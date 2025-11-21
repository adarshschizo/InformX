import re
from typing import List

URL_RE = re.compile(r'https?://\S+')
NON_ALPHA = re.compile(r'[^a-zA-Z\s]')

def basic_clean(text: str) -> str:
    t = text.lower()
    t = URL_RE.sub(' ', t)
    t = NON_ALPHA.sub(' ', t)
    t = re.sub(r'\s+', ' ', t).strip()
    return t

def batch_clean(texts: List[str]) -> List[str]:
    return [basic_clean(t) for t in texts]
