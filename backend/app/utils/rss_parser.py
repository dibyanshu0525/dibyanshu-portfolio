import re
import xml.etree.ElementTree as ET
from typing import Dict, Any, List, Optional


def extract_first_image(html_content: str) -> Optional[str]:
    """Extracts the first <img> src URL from an HTML fragment."""
    if not html_content:
        return None
    match = re.search(r'<img[^>]+src=["\']([^"\']+)["\']', html_content, re.IGNORECASE)
    if match:
        img_url = match.group(1)
        # Filter out 1x1 tracking pixels from Medium
        if "stat?event=post.clientViewed" in img_url:
            return None
        return img_url
    return None


def clean_html_to_excerpt(html_content: str, max_chars: int = 240) -> str:
    """Strips HTML tags and extracts a clean text excerpt."""
    if not html_content:
        return ""
    # Remove figure and script tags first
    cleaned = re.sub(r'<figure[^>]*>.*?</figure>', ' ', html_content, flags=re.DOTALL | re.IGNORECASE)
    cleaned = re.sub(r'<script[^>]*>.*?</script>', ' ', cleaned, flags=re.DOTALL | re.IGNORECASE)
    # Strip remaining HTML tags
    cleaned = re.sub(r'<[^>]+>', ' ', cleaned)
    # Normalize whitespaces
    cleaned = re.sub(r'\s+', ' ', cleaned).strip()
    # Unescape common entities
    cleaned = cleaned.replace("&amp;", "&").replace("&lt;", "<").replace("&gt;", ">").replace("&quot;", "\"").replace("&#39;", "'").replace("&nbsp;", " ")
    
    if len(cleaned) > max_chars:
        return cleaned[:max_chars].rsplit(" ", 1)[0] + "..."
    return cleaned


def estimate_read_time(text: str, wpm: int = 200) -> int:
    """Estimates reading time in minutes based on word count."""
    words = len(text.split())
    minutes = max(1, round(words / wpm))
    return minutes


def parse_medium_json(payload: Dict[str, Any]) -> List[Dict[str, Any]]:
    """Transforms raw rss2json output into structured blog post dictionaries."""
    items = payload.get("items", [])
    parsed = []
    
    for item in items:
        content = item.get("content", "") or item.get("description", "")
        thumbnail = item.get("thumbnail") or extract_first_image(content)
        excerpt = clean_html_to_excerpt(content)
        plain_text = re.sub(r'<[^>]+>', ' ', content)
        read_time = estimate_read_time(plain_text)
        
        guid = item.get("guid", "")
        # Extract ID from guid or link
        post_id = item.get("guid", "").split("/")[-1] if guid else item.get("link", "").split("/")[-1].split("?")[0]
        
        parsed.append({
            "id": post_id or f"medium-{len(parsed)+1}",
            "title": item.get("title", "Untitled Post"),
            "link": item.get("link", "https://dibyanshusharma16.medium.com/"),
            "pub_date": item.get("pubDate", ""),
            "author": item.get("author", "Dibyanshu Sharma"),
            "thumbnail": thumbnail,
            "excerpt": excerpt,
            "content": content,
            "categories": item.get("categories", []),
            "reading_time_minutes": read_time,
        })
        
    return parsed
