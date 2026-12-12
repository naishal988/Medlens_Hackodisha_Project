import io
import asyncio
import logging
import edge_tts
from typing import Dict, Optional

logger = logging.getLogger('medlens.tts')

# Free, high-quality Indian neural voices (primary tier)
# Expanded tier: these may not have dedicated edge-tts voices in all environments,
# frontend will gracefully fall back to window.speechSynthesis
VOICE_MAP: Dict[str, str] = {
    'en': 'en-IN-NeerjaNeural',
    'hi': 'hi-IN-SwaraNeural',
    'te': 'te-IN-ShrutiNeural',
    'gu': 'gu-IN-DhwaniNeural',
    'ta': 'ta-IN-PallaviNeural',
    'mr': 'mr-IN-AarohiNeural',
    'bn': 'bn-IN-TanishaaNeural',
    'kn': 'kn-IN-GaganNeural',
    'ml': 'ml-IN-MidhunNeural',
    'or': 'or-IN-SubhasiniNeural',
    'pa': 'pa-IN-GurneetNeural',
}

# Cache for voice availability check
_voice_availability_cache: Dict[str, bool] = {}

async def _check_voice_available(voice: str) -> bool:
    """Check if a specific edge-tts voice is available."""
    if voice in _voice_availability_cache:
        return _voice_availability_cache[voice]
    try:
        voices = await edge_tts.list_voices()
        available = any(v['ShortName'] == voice for v in voices)
        _voice_availability_cache[voice] = available
        if not available:
            logger.warning("TTS voice '%s' not found in edge-tts available voices. Will fallback to browser synthesis.", voice)
        return available
    except Exception as e:
        logger.warning("Failed to check edge-tts voice availability for '%s': %s", voice, str(e))
        _voice_availability_cache[voice] = False
        return False

async def _synthesize_async(text: str, voice: str) -> io.BytesIO:
    """
    Asynchronously streams MP3 audio chunks from edge-tts directly into an in-memory BytesIO buffer.
    """
    communicate = edge_tts.Communicate(text, voice)
    buffer = io.BytesIO()

    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            buffer.write(chunk["data"])

    if buffer.getbuffer().nbytes == 0:
        raise ValueError(f"edge-tts returned empty audio stream for voice {voice}")

    buffer.seek(0)
    return buffer

async def _generate_speech_async(text: str, language: str) -> Optional[io.BytesIO]:
    """
    Async core: tries edge-tts with voice availability check, returns None if voice unavailable.
    """
    voice = VOICE_MAP.get(language, 'en-IN-NeerjaNeural')
    logger.info("Generating TTS speech with voice: %s for language: %s (text length: %d)", voice, language, len(text))

    # Clean text of any accidental markdown symbols or asterisks before speaking
    clean_text = text.replace('*', '').replace('#', '').replace('`', '').strip()

    # Check voice availability first
    if not await _check_voice_available(voice):
        logger.info("Voice '%s' unavailable for language '%s', signaling fallback to browser speech synthesis.", voice, language)
        return None

    try:
        return await _synthesize_async(clean_text, voice)
    except Exception as e:
        logger.error("Error generating edge-tts audio for voice '%s': %s", voice, str(e), exc_info=True)
        raise e

def generate_speech(text: str, language: str = 'en') -> Optional[io.BytesIO]:
    """
    Synthesizes speech into an in-memory MP3 buffer with zero temp disk footprint.
    Returns None if the voice is unavailable (signaling frontend to use browser speech synthesis).
    """
    # Check if an asyncio event loop is already running in this thread
    loop = None
    try:
        loop = asyncio.get_running_loop()
    except RuntimeError:
        loop = None

    if loop and loop.is_running():
        # If in an active event loop (e.g., inside an async worker), run in a separate thread
        import concurrent.futures
        with concurrent.futures.ThreadPoolExecutor() as pool:
            return pool.submit(asyncio.run, _generate_speech_async(text, language)).result()
    else:
        return asyncio.run(_generate_speech_async(text, language))
