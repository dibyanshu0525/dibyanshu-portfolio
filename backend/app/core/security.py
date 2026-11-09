import html
import re


def sanitize_input(text: str) -> str:
    """Escapes HTML special characters and trims excess whitespace."""
    if not text:
        return ""
    cleaned = html.escape(text.strip())
    # Remove control characters
    cleaned = re.sub(r"[\x00-\x08\x0B\x0C\x0E-\x1F]", "", cleaned)
    return cleaned
