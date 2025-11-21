from pathlib import Path
import pandas as pd

def load_csv(path: str) -> pd.DataFrame:
    p = Path(path)
    if not p.exists():
        raise FileNotFoundError(f"Data file not found: {p}")
    df = pd.read_csv(p)
    if 'text' not in df.columns or 'label' not in df.columns:
        raise ValueError("Expected columns: text,label")
    return df
