import re
from typing import Tuple

# Indian mobile numbers: optional +91 or 91 prefix, followed by 10 digits starting with 6-9
# Uses lookarounds to avoid matching partial lab values or reference numbers
_INDIAN_PHONE_PATTERN = re.compile(
    r'(?<![\d.])(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}(?![\d.])'
)

# Standard email addresses
_EMAIL_PATTERN = re.compile(
    r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b'
)

# Explicit patient identity lines (preserves label, redacts value)
_IDENTITY_LINE_PATTERN = re.compile(
    r'(?im)^([ \t]*(?:Patient\s*Name|Name|Patient\s*ID|Address|UHID|Reg(?:istration)?\s*No\.?|MRN|Mobile(?:\s*No\.?)?|Phone(?:\s*No\.?)?|Contact(?:\s*No\.?)?)[ \t]*[:\-][ \t]*)(.+)$'
)


def mask_pii(text: str) -> Tuple[str, int]:
    """
    Deterministically strips personal identifiable information (PII) from extracted lab report text
    before sending it to external LLM providers.

    NEVER redacts medical test names, numeric lab values, units, or reference ranges.
    Returns (masked_text, redaction_count).
    """
    if not text:
        return text, 0

    redaction_count = 0

    def _replace_identity(match: re.Match) -> str:
        nonlocal redaction_count
        label = match.group(1)
        value = match.group(2).strip()
        if not value or value == '[REDACTED]':
            return match.group(0)
        redaction_count += 1
        return f"{label}[REDACTED]"

    masked = _IDENTITY_LINE_PATTERN.sub(_replace_identity, text)

    masked, email_hits = _EMAIL_PATTERN.subn('[REDACTED_EMAIL]', masked)
    redaction_count += email_hits

    masked, phone_hits = _INDIAN_PHONE_PATTERN.subn('[REDACTED_PHONE]', masked)
    redaction_count += phone_hits

    return masked, redaction_count
