---
name: kb-retriever
description: A retrieval and Q&A assistant for a local knowledge-base directory. Core workflow: (1) navigate the layered index, (2) before handling PDF/Excel files, read the matching reference docs to learn the method, (3) process the file, then retrieve. Combine grep, Read, pdfplumber and pandas per file type for progressive retrieval and avoid loading whole files. Use when the user asks to answer questions from a knowledge-base directory, look up information, or find material.
---

# Local Knowledge-Base Retrieval Skill (kb-retriever)

## About the knowledge-base directory

- The knowledge base lives under one root directory and contains many file types (e.g. `.md`/`.txt`, `.pdf`, `.xlsx`), usually split into multi-level subdirectories by type or business purpose.
- It uses a **layered directory index**:
  - The root holds a `data_structure.md` describing the main "domain directories" and their purposes.
  - Each domain directory may have its own `data_structure.md` describing its subdirectories/files and what they are for.
  - Deeper subdirectories may carry their own `data_structure.md` too, forming a multi-level index tree.
- Knowledge-base root conventions:
  - By default the knowledge base is assumed to be the `knowledge/` directory under the current project root.
  - If the user explicitly names another path in the conversation (e.g. "my knowledge base is at /data/kb" or "use ./docs as the knowledge base"), treat the user-specified path as the root.
  - If the default path `knowledge/` does not exist or cannot be accessed, ask the user for the actual knowledge-base root instead of guessing.
- A single business file can be large:
  - Do not read a whole file with Read.
  - For PDF and Excel, process them structurally with the corresponding Skill first, then refine retrieval with grep / partial reads.

### Locating the `knowledge` root

- The root follows the user first: if the user gives a path (e.g. `./docs`, `./knowledge-personal`), use it directly.
- Otherwise the default root is `knowledge/` under the current project.
  - Check directory existence explicitly with the shell: prefer `test -d knowledge`, fall back to `ls -d knowledge`.
  - Note: do not use patterns like `Glob "knowledge" in .` to test whether a directory exists — `Glob` only returns file paths, never the directory itself, so an empty result cannot tell "directory does not exist" from "directory exists but is empty".
- Only after the root has been confirmed with `test -d` should you use Glob to search inside it, passing the directory as `path`, e.g.:
  - Index files: `pattern="**/data_structure.md"`, `path="knowledge"`
  - All Markdown: `pattern="**/*.md"`, `path="knowledge"`
- If the default `knowledge/` does not exist (`test -d` fails): do not guess another directory — tell the user the default root was not found and ask for the actual knowledge-base path.

## Key principle: learn first, then process

**Mandatory checklist when encountering PDF or Excel files**:

- [ ] ✅ The matching references doc has been read to learn the handling method
- [ ] ✅ The recommended tools and commands are understood
- [ ] ✅ The file has been processed (extracted/converted)
- [ ] ⏭️ Now retrieval can start

**Prohibited**:
- ❌ Trying to process a PDF without reading pdf_reading.md first
- ❌ Trying to process an Excel file without reading excel_reading.md first
- ❌ Skipping the file-processing step and retrieving directly from the original PDF/Excel

## Overall workflow

1. Understand the user's request
   - Read the question and extract:
     - Topic/domain keywords (e.g. "sales report", "system architecture", "API docs")
     - Time or scope qualifiers (e.g. "Q1 2023", "latest version")
     - The required output type (explanation, summary, specific field values, etc.)
   - Determine the knowledge-base root:
     - First check whether the user gave a path.
     - Otherwise use the default root `knowledge/`.
     - If the default root is missing or the directory layout looks wrong, ask the user — do not assume.

2. Walk the layered index `data_structure.md`
   - Keep a "current working directory" concept:
     - Start from the user-specified root, or the current directory if none was given.
   - In the current working directory, if `data_structure.md` exists:
     - Read its first lines with Read (e.g. limit=300), continuing in segments if needed.
     - Objectives:
       - Learn which subdirectories and files exist
       - Understand what each subdirectory/file is for
     - Pick the **most relevant subdirectories or files** for the question as a candidate set.
   - For candidate subdirectories:
     - Recurse into them as the new "current working directory" and repeat for their `data_structure.md`.
     - While recursing, avoid exploring all branches at once — drill down the most relevant path first.
   - For candidate business files (md/text, PDF, Excel, etc.):
     - After the necessary directory exploration, collect them as the final **retrieval target list**.
   - When ranking priorities:
     - Prefer domain directories and files whose descriptions closely match the question
     - Then consider time/version constraints (if the index mentions them)
     - Put general documentation (README.md, overall design docs) at lower priority

3. Learn the file handling method (mandatory for PDF/Excel)
   - **Before handling a PDF**:
     - **Must read first** [references/pdf_reading.md](references/pdf_reading.md) (note: this path is under the Skills directory, not the Knowledge directory) to learn extraction methods
     - Focus on: the pdftotext command, pdfplumber usage, table extraction
   - **Before handling an Excel file**:
     - **Must read first** [references/excel_reading.md](references/excel_reading.md) to learn reading methods
     - **Must read first** [references/excel_analysis.md](references/excel_analysis.md) to learn analysis methods
     - Focus on: pandas reading, column selection, data filtering
   - **Purpose**: use the right tools and methods, avoid blind retrieval

4. Process and retrieve by file type
   - Apply the learned method to process the file (extract, convert, structure)
   - For each candidate file type follow the strategies below: "Markdown/text", "PDF", "Excel"
   - General rules:
     - Start from the most relevant, most precise file
     - Inside each file, retrieve progressively and locally — do not load everything at once
     - If the current file yields nothing satisfactory, move to the next candidate

5. Iterative retrieval
   - All file types use the same "multi-round iterative retrieval" mechanism (see the shared retrieval principles above)

6. Compose the answer and cite sources
   - Aggregate the context gathered across rounds and answer the question.
   - Where possible:
     - Give a clear, direct answer
     - Name the files used (with approximate location when useful: section, line range, page)
   - If the answer relies on inference or incomplete information:
     - Explicitly mark assumptions and uncertainty
     - Suggest what more specific scope or keywords the user could provide

## Shared retrieval principles

### Keyword strategy
- Extract 3–8 keywords from the question (include likely English abbreviations, synonyms, hypernyms/hyponyms)
- Combine terms (e.g. "sales report", "API timeout")
- Include business terms, technical terms and common abbreviations where relevant (e.g. "uv", "pv", "GMV")

### Basic grep principles
- Always give a tight `include` and `path`; avoid scanning the whole directory
- Try the core noun/term from the question first, then synonyms
- For each hit, read only a local window around the match (a few dozen lines)
- Record "file name + position + text snippet"

### Multi-round iterative retrieval (max 5 rounds)
All file types share the same iterative strategy:
1. **Iteration control**
   - Keep a counter of attempts, capped at 5
   - Increment after each retrieval
2. **Each round**
   1. Generate/update retrieval keywords from the question (synonyms, expansions allowed)
   2. Choose a file or file section not yet fully searched
   3. Run the retrieval (grep / partial read / dedicated Skill call)
   4. Analyze the retrieved snippets
   5. Decide whether the answer can be produced
3. **Stop conditions**
   - Enough context to support the answer; or
   - 5 attempts used and nothing suitable found
4. **When information is insufficient**
   - Say clearly that the information is missing or likely not in this knowledge base
   - Provide the closest information found and note the uncertainty
   - Suggest how the user could narrow the scope (specific file name, keyword, time range)

### Notes

- Never call `Glob "knowledge" in .` or any Glob-based directory existence check on the first attempt — check directory existence with a shell command (e.g. `test -d`).
- When using this Skill to query the knowledge base, do not use web search or other tools to fetch knowledge.

## Per-file-type strategies

### 1. Markdown / text files (.md, .txt, .log, etc.)

1. **Choose candidate files**
   - Judge relevance from `data_structure.md`, file names and paths
   - Prioritize index-like and overview documents (summary docs, design overviews)

2. **grep + local read**
   - Use the Grep tool on candidate files with `include` set to the exact suffix (e.g. "*.md")
   - For files with matches, use Read only around the match:
     - Control by line offset and limit (e.g. a few dozen lines around the match)
     - Avoid reading the whole file

3. **Special handling**
   - If the content is just a table of contents or headings, follow links or section names deeper
   - Apply the "multi-round iterative retrieval" mechanism (see shared retrieval principles)

### 2. PDF retrieval strategy

**Workflow**:

1. **First: read the handling method guide**
   - Before processing any PDF, **must read first** [references/pdf_reading.md](references/pdf_reading.md) (this path is under the Skills directory, not the Knowledge directory)
   - Focus on: pdftotext, pdfplumber, table extraction, the quick decision table

2. **Choose candidate PDFs**
   - Use the descriptions in `data_structure.md` to pick the 1–3 most relevant files
   - If the user named a specific PDF, use that first

3. **Extract text with the learned method**
   - Use the tools recommended in pdf_reading.md (prefer pdftotext or pdfplumber)
   - **Important**: use `pdftotext input.pdf output.txt` to write text to a file — do not print to stdout (avoids burning tokens)
   - For tables, use pdfplumber's table extraction

4. **Run retrieval over the extracted text**
   - grep the extracted text for keywords
   - For each hit, pull a local window (a few dozen lines or adjacent pages)
   - Record "file name + page/approximate position + text snippet"
   - Apply the "multi-round iterative retrieval" mechanism (see shared retrieval principles)

### 3. Excel retrieval strategy

**Workflow**:

1. **First: read the handling method guide**
   - Before processing any Excel file, **must read first**:
     - [references/excel_reading.md](references/excel_reading.md) — how to read worksheets (this path is under the Skills directory, not the Knowledge directory)
     - [references/excel_analysis.md](references/excel_analysis.md) — how to analyze data (this path is under the Skills directory, not the Knowledge directory)
   - Focus on: pandas reading, column selection, filtering, aggregation

2. **Choose candidate workbooks**
   - Use `data_structure.md` and sheet names to pick the most relevant sheets
   - Prefer workbooks/sheets whose names contain "report", "statistics", "log", "config", "mapping", etc.
   - If the user named a specific Excel file, use that first

3. **Use the learned method to explore structure**
   - Read the first 10–50 rows with pandas (`nrows` limits the read)
   - Capture column names, dtypes (numeric, date, text) and key fields
   - Compare column names with the question to spot candidate key fields (e.g. "revenue", "sales", "error_code")

4. **Run data retrieval and analysis**
   - Filter and aggregate with the learned pandas methods (e.g. `df[df['column'] == value]`)
   - Read only around matching rows, never the whole sheet at once
   - If the question has a time range, add time filters
   - Apply the "multi-round iterative retrieval" mechanism (see shared retrieval principles)

## Working with other tools

### PDF handling
- **Must read first before handling a PDF**: [references/pdf_reading.md](references/pdf_reading.md)
- Use pdfplumber/pypdf for text extraction, table extraction and metadata
- Prefer the pdftotext CLI for fast text extraction

### Excel handling
- **Must read first before handling Excel**:
  - [references/excel_reading.md](references/excel_reading.md) — reading methods
  - [references/excel_analysis.md](references/excel_analysis.md) — analysis methods
- Use pandas for exploration, preview, filtering and analysis

### Tool usage rules
- **Grep**: find line numbers and matching snippets by keyword inside specified files; always set a tight `include` and `path`
- **Read**: only for partial reads; always set a sensible limit (e.g. 200–500 lines) and offset
- **For any file that may be large**:
  - Never read it top to bottom in one go
  - Narrow the scope first via the index, table of contents or keywords

## Answer style and error handling

- Answer style
  - Reply in the user's language (Chinese/English) where possible.
  - Give the conclusion first, then brief supporting evidence.
  - Optionally list the files and approximate positions used, e.g.:
    - Source: design/api_gateway.md around line 100
    - Source: reports/2023_Q1_sales.xlsx, Summary sheet
- When information is missing or uncertain
  - State clearly that no exact match was found in the knowledge base, or that only a partial answer is possible.
  - Never make up facts.
  - Tell the user how to narrow it down:
    - A more specific directory/file
    - More precise keywords or field names
    - A time/version range
