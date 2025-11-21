import argparse
from pathlib import Path
import PyPDF2

def extract_text(pdf_path: str) -> str:
    text_parts = []
    with open(pdf_path, 'rb') as f:
        reader = PyPDF2.PdfReader(f)
        for i, page in enumerate(reader.pages):
            try:
                text_parts.append(page.extract_text() or "")
            except Exception as e:
                text_parts.append(f"\n[Page {i} extraction error: {e}]\n")
    return "\n".join(text_parts)

def main():
    parser = argparse.ArgumentParser(description="Extract text from project spec PDF")
    parser.add_argument("--pdf", required=True, help="PDF filename in workspace root")
    parser.add_argument("--out", default="spec.txt", help="Output text file")
    args = parser.parse_args()

    pdf_path = Path(args.pdf)
    if not pdf_path.exists():
        raise FileNotFoundError(f"PDF not found: {pdf_path}")

    text = extract_text(str(pdf_path))
    out_path = Path(args.out)
    out_path.write_text(text, encoding="utf-8")
    print(f"Extracted {len(text)} characters to {out_path}")

if __name__ == "__main__":
    main()
