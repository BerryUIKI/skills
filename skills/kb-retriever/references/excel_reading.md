# Reading Excel Files

> ⚠️ **Note before using this document**: Read this before actually processing Excel files, to learn the correct pandas reading approach. Use it together with excel_analysis.md.

Core methods for reading Excel files with pandas.

## Quick Start

**Most common way to read:**
```python
import pandas as pd

# Read the first worksheet (or a specified worksheet)
df = pd.read_excel("data.xlsx", sheet_name="Sheet1")

# Read only the first few rows to inspect the structure
df_preview = pd.read_excel("data.xlsx", nrows=10)

# Read only the columns you need (improves performance)
df = pd.read_excel("data.xlsx", usecols=["column1", "column2", "column3"])
```

## Reading a Single Worksheet

```python
import pandas as pd

# Read a specified worksheet
df = pd.read_excel("data.xlsx", sheet_name="Sheet1")

# View the first few rows
print(df.head())

# Basic statistics
print(df.describe())
```

## Reading All Worksheets in a Workbook

```python
import pandas as pd

# Read all worksheets
excel_file = pd.ExcelFile("workbook.xlsx")

for sheet_name in excel_file.sheet_names:
    df = pd.read_excel(excel_file, sheet_name=sheet_name)
    print(f"\n{sheet_name}:")
    print(df.head())
```

## Reading Specific Columns

```python
import pandas as pd

# Read only the specified columns (improves performance)
df = pd.read_excel("data.xlsx", usecols=["column1", "column2", "column3"])
```

## Performance Options

- Use `usecols` to read only the columns you need
- Use the `dtype` parameter to specify column types and speed up reading
- Choose the appropriate engine based on file type: `engine='openpyxl'` or `engine='xlrd'`

## Handling Large Files

For very large Excel files, avoid reading the whole file at once:
- Use the `nrows` parameter to limit the number of rows read
- Read the first few rows first to understand the data structure
- Process the data in batches as needed
