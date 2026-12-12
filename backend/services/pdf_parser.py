import io
import logging
from typing import Optional
import pdfplumber

logger = logging.getLogger('medlens.pdf_parser')

def extract_text_and_tables_from_pdf(pdf_bytes: bytes) -> str:
    """
    Extracts text and tabular data from raw PDF bytes using pdfplumber.
    Returns concatenated, formatted string of all textual content.
    """
    extracted_text_chunks = []

    try:
        with pdfplumber.open(io.BytesIO(pdf_bytes)) as pdf:
            logger.info("Parsing PDF with %d pages", len(pdf.pages))
            
            for page_idx, page in enumerate(pdf.pages, start=1):
                # 1. Extract plain text
                page_text = page.extract_text()
                if page_text and page_text.strip():
                    extracted_text_chunks.append(f"--- Page {page_idx} Text ---\n{page_text.strip()}")

                # 2. Extract tables to preserve tabular blood test structures
                tables = page.extract_tables()
                if tables:
                    for table_idx, table in enumerate(tables, start=1):
                        table_lines = []
                        for row in table:
                            if row:
                                # Clean cells
                                cleaned_cells = [str(cell).strip().replace('\n', ' ') if cell is not None else '' for cell in row]
                                if any(cleaned_cells):
                                    table_lines.append(" | ".join(cleaned_cells))
                        if table_lines:
                            extracted_text_chunks.append(
                                f"--- Page {page_idx} Table {table_idx} ---\n" + "\n".join(table_lines)
                            )
                            
    except Exception as e:
        logger.warning("pdfplumber encountered error while extracting text: %s", str(e))

    full_text = "\n\n".join(extracted_text_chunks).strip()
    logger.info("Total extracted characters from PDF: %d", len(full_text))
    return full_text
