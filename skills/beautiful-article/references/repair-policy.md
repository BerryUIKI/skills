# Repair policy (minimal slices)

Fix in the smallest units. **Write** `review/repair-log.md` **only if there are repairs** (not written for one-pass / no repairs).

## Forbidden

- **Rewriting the whole article** after the user reports a single issue.
- Changing the **confirmed article structure** to fix a visual issue.
- Deleting content the user **specified as must-keep** to compress information.

## Minimal-slice table

| Problem | Minimal fix unit |
|---|---|
| Missing information | Corresponding Section / Table / CodeBlock |
| Information too dense | Paragraphs and local Raw of the corresponding Section |
| Wrong theme | Theme section of `plan/plan.md` + local token / Raw |
| Wrong image | Corresponding image + Assets section of `plan/plan.md` |
| Wrong hero | Hero / Lead / Summary |
| Raw gone off track | Single Raw block |
| Mobile issue | Corresponding CSS / component layout |
| Build error | Specific file and line |

## repair-log.md format

```markdown
## <date> <who reported / which Reviewer>
- Problem: <one sentence>
- Layer: <rhythm / visual / content / build>
- Minimal fix unit: <Section 03 / raw-blocks/02 / main.tsx theme ...>
- Change: <what was changed>
- Verification: <dev preview / npm run html passes / console clean>
```

First locate which layer it is (content / structure / visual / build), then change the minimal slice; **do not redo the whole article**.
