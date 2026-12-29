# class: UML class diagram

Draw types, their attributes and methods, and six relationships: inheritance, realization, composition, aggregation, association, dependency. Each type uses the standard three compartments: type header, attributes, methods.

## Minimal example

```json
{
  "schema": 2,
  "kind": "class",
  "title": "Zoo",
  "types": [
    { "id": "Animal", "stereotype": "abstract",
      "attributes": [{ "name": "name", "type": "string" }],
      "methods": [{ "name": "speak", "returns": "string" }] },
    { "id": "Swimmer", "stereotype": "interface",
      "methods": ["swim()"] },
    { "id": "Duck",
      "methods": [{ "name": "speak", "returns": "string" }, { "name": "swim" }] },
    { "id": "Zoo",
      "attributes": [{ "name": "animals", "type": "Animal[]", "visibility": "private" }],
      "methods": [{ "name": "add", "parameters": "a: Animal", "returns": "void" }] },
    { "id": "Diet", "stereotype": "enum", "attributes": ["HERBIVORE", "CARNIVORE"] }
  ],
  "relationships": [
    { "from": "Duck", "to": "Animal", "kind": "inheritance" },
    { "from": "Duck", "to": "Swimmer", "kind": "realization" },
    { "from": "Zoo", "to": "Animal", "kind": "composition", "label": "owns" },
    { "from": "Animal", "to": "Diet", "kind": "dependency" }
  ]
}
```

## Fields

| Field | Values | Description |
|---|---|---|
| `types` or `classes` | Array | Types. Required. |
| `types[].id` (or `name`) | Text | Type name; must follow id rules |
| `types[].label` | Text | Displayed name; falls back to `id` (write generics such as `Repo<T>` here) |
| `types[].stereotype` | `class` (default) `interface` `abstract` `enum` | Type kind; appears in the header and changes the color scheme |
| `types[].attributes` or `fields` | Array | Attributes. Items are strings (shown as-is) or `{ name, type, visibility }` |
| `types[].methods` | Array | Methods. Items are strings or `{ name, parameters, returns, visibility }` |
| `visibility` | `public` (default) `private` `protected` `package` | Shown as `+` `-` `#` `~` |
| `types[].package` | Text | Owning package or module. Types with a package are boxed by it; packages lay out left to right in first-appearance order, and types without a package go in the rightmost column. Inheritance hierarchies align across packages: base class above, subclass below. |
| `types[].note` `focal` `sources` | | As in `README.md` |
| `relationships` or `relations` | Array | Relationships, see below |

The method `{ "name": "add", "parameters": "a: Animal", "returns": "void" }` renders as `+ add(a: Animal)`, with the return type right-aligned.

## Relationship `kind`

| `kind` | Drawing | Reading of `from` → `to` |
|---|---|---|
| `inheritance` (or `extends`) | Solid line, hollow triangle pointing to `to` | `from` inherits `to` |
| `realization` (or `implements`) | Dashed line, hollow triangle pointing to `to` | `from` implements interface `to` |
| `composition` | Solid line, filled diamond at the `from` end | `from` is composed of `to`; born and dying together |
| `aggregation` | Solid line, hollow diamond at the `from` end | `from` contains `to`; `to` can exist independently |
| `association` | Solid line, open arrow | `from` holds a reference to `to` |
| `dependency` (default) | Dashed line, open arrow | `from` uses `to` |

A relationship may carry `multiplicity`, printed at the two ends: `["1", "*"]` means 1 at the `from` end, many at the `to` end; a single string (`"0..1"`) prints only at the `to` end.

```json
{ "from": "Order", "to": "LineItem", "kind": "composition", "multiplicity": ["1", "1..*"] }
```

On screen destinations, the several inheritance edges to the same parent (or interface) merge into one tree: they first converge into a trunk, then attach to the parent, instead of drawing one diagonal each.

## How to write it clearly

- One class diagram makes one design point; up to ten types reads best. List only attributes and methods relevant to that point.
- No ordering needed: the engine layers by inheritance and realization, parents and interfaces above, subclasses below, and inheritance arrows point up.
