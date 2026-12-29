# Reading and Analyzing PDFs

> ⚠️ **Note before using this document**: Read this document fully before actually processing PDF files, to choose the most suitable tool and method. Do not attempt to process PDFs blindly without reading it.

Methods for extracting text, tables, and metadata from PDF files.

## Quick Decision Table

| Scenario | Recommended Tool | Reason | Command/Code Example |
|------|----------|------|--------------|
| Plain text extraction (most common) | pdftotext command | Fastest and simplest | `pdftotext input.pdf output.txt` |
| Layout must be preserved | pdftotext -layout | Keeps the original typesetting | `pdftotext -layout input.pdf output.txt` |
| Tables need extraction | pdfplumber | Strong table recognition | `page.extract_tables()` |
| Metadata needed | pypdf | Lightweight | `reader.metadata` |
| Scanned PDF (image) | OCR (pytesseract) | No other option | Convert to images first, then OCR |

## Text Extraction Priority

**Recommended priority (high to low)**:
1. **pdftotext command-line tool** (fastest, suitable for most PDFs)
2. pdfplumber (suitable when layout must be preserved or tables extracted)
3. pypdf (lightweight, suitable for simple extraction)
4. OCR (only for scanned PDFs or cases where text cannot be extracted directly)

## Quick Start: Using pdftotext (Recommended)

> ⚠️ **Important**: You must save the output to a file; do not print it directly to the terminal (stdout), or it will consume a large number of tokens!

```bash
# ✅ Correct: extract text to a file (fastest and simplest)
pdftotext input.pdf output.txt

# ✅ Correct: preserve layout and write to a file
pdftotext -layout input.pdf output.txt

# ✅ Correct: extract specific pages to a file
pdftotext -f 1 -l 5 input.pdf output.txt  # Pages 1-5

# ❌ Wrong: do not use stdout (consumes many tokens)
# pdftotext input.pdf -
```

**Workflow**:
1. Use pdftotext to extract text to a temporary file
2. Search the generated text file with grep or the Read tool
3. Read only the context around matching parts, not the whole document

If you need to process within Python:

```python
from pypdf import PdfReader

# Read the PDF
reader = PdfReader("document.pdf")
print(f"Pages: {len(reader.pages)}")

# Extract text
text = ""
for page in reader.pages:
    text += page.extract_text()
```

## Python Libraries

### pypdf - Basic Text Extraction

```python
from pypdf import PdfReader

reader = PdfReader("document.pdf")

# Extract all text
for page in reader.pages:
    text = page.extract_text()
    print(text)

# Extract metadata
meta = reader.metadata
print(f"Title: {meta.title}")
print(f"Author: {meta.author}")
print(f"Subject: {meta.subject}")
print(f"Creator: {meta.creator}")
```

### pdfplumber - Layout-Preserving Text and Table Extraction

#### Extract Text (Preserve Layout)

```python
import pdfplumber

with pdfplumber.open("document.pdf") as pdf:
    for page in pdf.pages:
        text = page.extract_text()
        print(text)
```

#### Extract Tables

```python
with pdfplumber.open("document.pdf") as pdf:
    for i, page in enumerate(pdf.pages):
        tables = page.extract_tables()
        for j, table in enumerate(tables):
            print(f"Table {j+1} on page {i+1}:")
            for row in table:
                print(row)
```

#### Advanced Table Extraction (Convert to DataFrame)

```python
import pandas as pd

with pdfplumber.open("document.pdf") as pdf:
    all_tables = []
    for page in pdf.pages:
        tables = page.extract_tables()
        for table in tables:
            if table:  # Check that the table is non-empty
                df = pd.DataFrame(table[1:], columns=table[0])
                all_tables.append(df)

# Merge all tables
if all_tables:
    combined_df = pd.concat(all_tables, ignore_index=True)
    combined_df.to_excel("extracted_tables.xlsx", index=False)
```

#### Precise Text Extraction with Coordinates

```python
import pdfplumber

with pdfplumber.open("document.pdf") as pdf:
    page = pdf.pages[0]

    # Extract all characters and their coordinates
    chars = page.chars
    for char in chars[:10]:  # First 10 characters
        print(f"Char: '{char['text']}' at x:{char['x0']:.1f} y:{char['y0']:.1f}")

    # Extract text by bounding box (left, top, right, bottom)
    bbox_text = page.within_bbox((100, 100, 400, 200)).extract_text()
```

#### Advanced Settings for Complex Tables

```python
import pdfplumber

with pdfplumber.open("complex_table.pdf") as pdf:
    page = pdf.pages[0]

    # Custom table extraction settings
    table_settings = {
        "vertical_strategy": "lines",
        "horizontal_strategy": "lines",
        "snap_tolerance": 3,
        "intersection_tolerance": 15
    }
    tables = page.extract_tables(table_settings)

    # Visual debugging
    img = page.to_image(resolution=150)
    img.save("debug_layout.png")
```

### pypdfium2 - Fast Rendering and Text Extraction

```python
import pypdfium2 as pdfium

# Load the PDF
pdf = pdfium.PdfDocument("document.pdf")

# Extract text
for i, page in enumerate(pdf):
    text = page.get_text()
    print(f"Page {i+1} text length: {len(text)} chars")
```

#### Render PDF Pages to Images

```python
import pypdfium2 as pdfium
from PIL import Image

pdf = pdfium.PdfDocument("document.pdf")

# Render a single page
page = pdf[0]  # First page
bitmap = page.render(
    scale=2.0,  # High resolution
    rotation=0  # No rotation
)

# Convert to a PIL Image
img = bitmap.to_pil()
img.save("page_1.png", "PNG")

# Process multiple pages
for i, page in enumerate(pdf):
    bitmap = page.render(scale=1.5)
    img = bitmap.to_pil()
    img.save(f"page_{i+1}.jpg", "JPEG", quality=90)
```

## Command-Line Tools

### pdftotext (poppler-utils)

> ⚠️ **Performance**: Always write to a file to avoid consuming tokens

```bash
# ✅ Extract text to a file
pdftotext input.pdf output.txt

# ✅ Preserve layout and extract to a file
pdftotext -layout input.pdf output.txt

# ✅ Extract specific pages to a file
pdftotext -f 1 -l 5 input.pdf output.txt  # Pages 1-5

# ✅ Extract text with coordinates to an XML file (for structured data)
pdftotext -bbox-layout document.pdf output.xml

# ❌ Avoid: do not omit the output filename (it will print to stdout)
# pdftotext input.pdf
```

### Advanced Image Conversion (pdftoppm)

```bash
# Convert to PNG with a specified resolution
pdftoppm -png -r 300 document.pdf output_prefix

# Convert a specific page range at high resolution
pdftoppm -png -r 600 -f 1 -l 3 document.pdf high_res_pages

# Convert to JPEG with a specified quality
pdftoppm -jpeg -jpegopt quality=85 -r 200 document.pdf jpeg_output
```

### Extract Embedded Images (pdfimages)

```bash
# Extract all images
pdfimages -j input.pdf output_prefix

# List image information (without extracting)
pdfimages -list document.pdf

# Extract in original format
pdfimages -all document.pdf images/img
```

## OCR Extraction (Scanned PDF)

```python
# Required: pip install pytesseract pdf2image
import pytesseract
from pdf2image import convert_from_path

# Convert PDF to images
images = convert_from_path('scanned.pdf')

# OCR each page
text = ""
for i, image in enumerate(images):
    text += f"Page {i+1}:\n"
    text += pytesseract.image_to_string(image)
    text += "\n\n"

print(text)
```

## Handling Encrypted PDFs

```python
from pypdf import PdfReader

try:
    reader = PdfReader("encrypted.pdf")
    if reader.is_encrypted:
        reader.decrypt("password")

    # After decryption, text can be extracted normally
    for page in reader.pages:
        text = page.extract_text()
        print(text)
except Exception as e:
    print(f"Failed to decrypt: {e}")
```

```bash
# Decrypt with qpdf (password required)
qpdf --password=mypassword --decrypt encrypted.pdf decrypted.pdf

# Check encryption status
qpdf --show-encryption encrypted.pdf
```

## Batch Processing

```python
import os
import glob
from pypdf import PdfReader
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def batch_extract_text(input_dir):
    """Batch extract text"""
    pdf_files = glob.glob(os.path.join(input_dir, "*.pdf"))

    for pdf_file in pdf_files:
        try:
            reader = PdfReader(pdf_file)
            text = ""
            for page in reader.pages:
                text += page.extract_text()

            output_file = pdf_file.replace('.pdf', '.txt')
            with open(output_file, 'w', encoding='utf-8') as f:
                f.write(text)
            logger.info(f"Extracted text from: {pdf_file}")

        except Exception as e:
            logger.error(f"Failed to extract text from {pdf_file}: {e}")
            continue
```

## Performance Optimization

1. **Prefer file output**: Always save pdftotext output to a file, then search with grep/Read; avoid printing directly to the terminal, which consumes many tokens
2. **Large PDFs**: Process page by page in a streaming fashion; avoid loading the whole file at once
3. **Text extraction**: `pdftotext` is fastest; pdfplumber suits structured data and tables
4. **Image extraction**: `pdfimages` is much faster than rendering pages
5. **Memory management**: Process large files page by page or in chunks

## Quick Reference

| Task | Best Tool | Command/Code |
|------|----------|-----------|
| Extract text | pdfplumber | `page.extract_text()` |
| Extract tables | pdfplumber | `page.extract_tables()` |
| Command-line extraction | pdftotext | `pdftotext -layout input.pdf` |
| OCR scanned PDF | pytesseract | Convert to images first, then OCR |
| Extract metadata | pypdf | `reader.metadata` |
| PDF to image | pypdfium2 | `page.render()` |

## Available Packages

- **pypdf** - Basic operations (BSD license)
- **pdfplumber** - Text and table extraction (MIT license)
- **pypdfium2** - Fast rendering and extraction (Apache/BSD license)
- **pytesseract** - OCR (Apache license)
- **pdf2image** - PDF to images
- **poppler-utils** - Command-line tools (GPL-2 license)
