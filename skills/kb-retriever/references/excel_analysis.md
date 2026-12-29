# Excel Data Analysis

> ⚠️ **Note before using this document**: Read this before actually analyzing Excel data, to learn the correct pandas analysis approach. First read excel_reading.md to learn how to read the data.

Common analysis operations on Excel data with pandas.

## Quick Reference

| Task | Common Method | Code Example |
|------|----------|----------|
| Filter by condition | Boolean indexing | `df[df['sales'] > 10000]` |
| Grouped aggregation | groupby | `df.groupby('region')['sales'].sum()` |
| Sort | sort_values | `df.sort_values('sales', ascending=False)` |
| Compute new column | Direct assignment | `df['profit'] = df['revenue'] - df['cost']` |
| Statistical summary | describe | `df.describe()` |

## Grouped Aggregation (GroupBy)

```python
import pandas as pd

df = pd.read_excel("sales.xlsx")

# Group by a column and aggregate
sales_by_region = df.groupby("region")["sales"].sum()
print(sales_by_region)

# Group by multiple columns with multiple aggregations
result = df.groupby(["region", "product"]).agg({
    "sales": "sum",
    "quantity": "count",
    "price": "mean"
})
```

## Data Filtering

```python
# Filter rows by condition
high_sales = df[df["sales"] > 10000]

# Multiple-condition filtering
filtered = df[(df["sales"] > 10000) & (df["region"] == "North")]

# Filter with isin
selected = df[df["product"].isin(["A", "B", "C"])]
```

## Derived Metric Calculation

```python
# Compute a new column
df["profit_margin"] = (df["revenue"] - df["cost"]) / df["revenue"]

# Percentage calculation
df["growth_rate"] = (df["current"] - df["previous"]) / df["previous"] * 100

# Cumulative sum
df["cumulative_sales"] = df["sales"].cumsum()
```

## Sorting

```python
# Sort by a single column
df_sorted = df.sort_values("sales", ascending=False)

# Sort by multiple columns
df_sorted = df.sort_values(["region", "sales"], ascending=[True, False])
```

## Pivot Tables

```python
# Create a pivot table
pivot = pd.pivot_table(
    df,
    values="sales",
    index="region",
    columns="product",
    aggfunc="sum",
    fill_value=0
)

print(pivot)
```

## Statistical Analysis

```python
# Basic statistics
print(df.describe())

# Statistics for a specific column
print(df["sales"].mean())
print(df["sales"].median())
print(df["sales"].std())

# Count statistics
print(df["category"].value_counts())
```

## Data Merging

```python
# Vertically concatenate multiple DataFrames
combined = pd.concat([df1, df2], ignore_index=True)

# Merge on a common column (similar to a SQL JOIN)
merged = pd.merge(sales, customers, on="customer_id", how="left")
```

## Data Cleaning

```python
# Drop duplicate rows
df = df.drop_duplicates()

# Handle missing values
df = df.fillna(0)  # Fill with 0
df = df.dropna()   # Drop rows with missing values

# Trim whitespace
df["name"] = df["name"].str.strip()

# Type conversion
df["date"] = pd.to_datetime(df["date"])
df["amount"] = pd.to_numeric(df["amount"], errors="coerce")
```
