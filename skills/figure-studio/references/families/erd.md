# erd: database table schema

Draw physical tables, all columns, keys, and the cardinality between tables. Edges use standard crow's-foot notation; tables are grouped into columns by business domain. When a column writes `ref`, the relationship edge is drawn automatically; no need to write one separately.

## Minimal example

```json
{
  "schema": 2,
  "kind": "erd",
  "title": "Store DB Tables",
  "tables": [
    { "id": "users", "domain": "Accounts", "columns": [
      { "name": "id", "type": "uuid", "pk": true },
      { "name": "email", "type": "text", "unique": true }
    ] },
    { "id": "orders", "domain": "Transactions", "columns": [
      { "name": "id", "type": "uuid", "pk": true },
      { "name": "user_id", "type": "uuid", "ref": "users.id" },
      { "name": "total", "type": "numeric", "note": "tax-inclusive" }
    ] },
    { "id": "order_items", "domain": "Transactions", "columns": [
      { "name": "order_id", "type": "uuid", "ref": "orders.id" },
      { "name": "sku", "type": "text", "ref": "products.sku" },
      { "name": "qty", "type": "int" }
    ] },
    { "id": "products", "domain": "Products", "columns": [
      { "name": "sku", "type": "text", "pk": true },
      { "name": "name", "type": "text" },
      { "name": "discontinued_at", "type": "timestamptz", "nullable": true }
    ] }
  ]
}
```

## Fields

| Field | Values | Description |
|---|---|---|
| `tables` or `entities` | Array | Tables. Required. |
| `tables[].id` (or `name`) | Text | The table name goes here; must follow id rules |
| `tables[].label` | Text | Name shown in the header; falls back to `id` |
| `tables[].domain` | Text | Business domain. Tables in the same domain stack in one column, a domain frame is drawn around them, and the header shows `«domain name»`; columns lay out left to right by foreign-key direction. |
| `tables[].note` `focal` `sources` | | As in `README.md` |
| `tables[].columns` or `attributes` | Array | Columns, listed in order |
| `columns[].name` | Text | Required |
| `columns[].type` | Text | SQL type; falls back to `varchar` when omitted |
| `columns[].pk` | `true` | Primary key |
| `columns[].unique` | `true` | Unique key |
| `columns[].ref` | `"table.column"` | Foreign key referencing another table's column; it is marked `fk` automatically and the relationship edge is drawn |
| `columns[].keys` | Subset of `["pk", "fk", "uk", "idx"]` | Write several keys at once; equivalent to the shorthands above |
| `columns[].nullable` | `true` | Nullable; adds `?` after the column name |
| `columns[].note` or `comment` | Text | Column comment |
| `relations` or `relationships` | Array | Explicit relationships, see below |
| `comments` | `true` `false` | Whether column comments (`note`/`comment`) print in the table. When omitted, they print on screen destinations and not on journals and slides. |

## Relationships and cardinality

A relationship inferred from `ref` points from the referenced table to the referencing table. Cardinality is `1..1` when the foreign-key column is itself a unique key (or this table's only primary key), otherwise `1..*`.

When the inference is wrong, or you want a relationship without a foreign-key column, write it explicitly:

```json
"relations": [
  { "from": "users", "to": "orders", "cardinality": "1..*", "label": "places" }
]
```

| `cardinality` | Reading | Line type |
|---|---|---|
| `1..1` or `1:1` | One to one | Solid |
| `1..*` or `1:n` | One to many (default) | Solid |
| `0..1` | One to zero or one | Dashed |
| `0..*` | One to zero or many | Dashed |
| `*..1` or `n:1` | Many to one | Solid |
| `*..*` or `m:n` | Many to many | Solid |

`from` is the side on the left of the cardinality. On the same pair of tables, an explicit relationship replaces the inferred one.

On screen destinations, edges enter and leave **specific column rows**: a relationship inferred from `ref` connects automatically to the referenced key and foreign-key row. For an explicit relationship to attach to column rows, write `fromCol` (the referenced key in the `from` table) and `toCol` (the foreign key in the `to` table, may also be written `fk`):

```json
{ "from": "users", "to": "orders", "fromCol": "id", "toCol": "user_id", "cardinality": "1..*" }
```

On journals and slides, edges still enter and leave at the side midpoint of the table to save space.

## How to write it clearly

- Keep table and column names as in the database, untranslated; put explanations in `note`.
- For a large table with many columns, list only the primary key, foreign keys, and the columns this figure explains; note the rest in the caption.
- Screen destinations hold twenty-plus tables; for paper or slides, split by business domain.
- When domains do not fit in a row, the engine splits them into two rows or one column; tables inside a domain still stack vertically.
