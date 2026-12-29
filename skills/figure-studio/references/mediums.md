# Destinations

A destination decides three things: how wide the figure may be at most, how small the text may be, and which fonts and colors are accepted. Canvas units are the final size: pt for print, px for screen.

`fig mediums` lists every destination. Common ones are below.

## Papers and grant applications

| Destination | Width | Label size | Minimum size | Font | Verification |
|---|---|---|---|---|---|
| `paper.nature.single` / `.double` | 89 mm / 183 mm, max 170 mm tall | 6–7 pt | 5 pt | Arial or Helvetica; text must be editable | Verified against official guidelines |
| `paper.science.1col` / `.2col` / `.3col` | 57 / 121 / 184 mm | 6–7 pt | 5 pt | Helvetica preferred | Verified against official notes |
| `paper.ieee.single` / `.double` | 88.9 mm / 182 mm | 9–10 pt | 8 pt | Helvetica, Times New Roman, Arial | Verified against official notes |
| `paper.cell.single` / `.double` | 85 mm / 174 mm | 6–8 pt | 6 pt | Arial | Third-party summary, not verified officially |
| `paper.neurips` | 5.5 in (full width) | 7–9 pt | 6 pt | Any | Width from the template; sizes are suggested |
| `paper.icml.single` / `.double` | 3.25 / 6.75 in | 7–9 pt | 6 pt | Any | Same as above |
| `paper.cvpr.single` / `.double` | 3.25 / 6.875 in | 7–9 pt | 6 pt | Any | Same as above |
| `paper.acl.single` / `.double` | 7.7 cm / 16 cm | 7–9 pt | 6 pt | Any | Width verified against official format notes |
| `thesis.cn` | 150 mm (est.) | 9–10.5 pt | 7.5 pt | SimSun, SimHei, Times New Roman | Varies by school; adjust per template |
| `grant.nsfc` | 146 mm (est.) | 9–10.5 pt | 7.5 pt | Same as above | Estimated from Word default margins |

Paper destinations:

- Require colorblind separability. `thesis.cn` and `grant.nsfc` also require grayscale separability, as they are mostly printed in black and white.
- Reject hand-drawn and dark styles; the engine turns them away.
- The title is not drawn in the figure. `title` is left for the caption and written into the SVG `<title>`.
- When verification is not "verified against official", the receipt carries a `note`, and at delivery tell the user to check the submission guidelines or school template.

## Slides, documents, social

| Destination | Size | Label size | Minimum size | Notes |
|---|---|---|---|---|
| `slide.16x9` | Figure 12 × 5.56 in, page 13.33 × 7.5 in | 18–28 pt | 14 pt | Top reserved for the slide title. PPTX export is a full page. |
| `slide.4x3` | Page 10 × 7.5 in | 18–28 pt | 14 pt | |
| `doc.inline` | 720 px wide | 13–15 px | 12 px | Figure in a document or blog body |
| `doc.wide` | 1080 px wide | 14–16 px | 12 px | Full-width figure |
| `doc.readme` | 840 px wide | 13–15 px | 12 px | GitHub body column about 846 px |
| `social.xhs` | 1080 × 1440 px, fixed canvas | 30–46 px | 26 px | XHS 3:4 vertical; the title draws above the figure |
| `social.wechat` | 1080 px wide, height free | 30–40 px | 26 px | Public-account body image |
| `social.wechat-cover` | 900 × 383 px, fixed canvas | 22–34 px | 18 px | Public-account cover 2.35:1 |

The numbers for these are set by this Skill itself, with no official spec. Social sizes convert from "a 1080 px wide figure is about 390 pt wide on a phone"; 26 px is about 9.4 pt.

## Aliases

Common names the user says may be used directly: `nature`, `science`, `ieee`, `cell`, `neurips`, `icml`, `cvpr`, `acl`, `thesis`, `nsfc`, `ppt`, `slide`, `readme`, `doc`, `xhs`, `wechat`, `wechat-cover`. Journal aliases default to the full-width version.

## Template width not in the table

Follow the size rules of the closest destination, changing only the width:

```bash
fig finalize fig.json --medium thesis.cn --width 160mm
fig finalize fig.json --medium paper.neurips --width 3.25in --max-height 90mm
```

Width may carry `mm`, `cm`, `in`, `pt`, `px`.

If you reuse it often, write your own destination file in the same format as `assets/mediums.json`:

```json
{
  "mediums": {
    "thesis.myschool": { "extends": "thesis.cn", "name": "My University Thesis", "width": 453.5, "source": "https://example.edu/thesis-template", "verified": "2026-11-22", "status": "verified" }
  }
}
```

```bash
fig finalize fig.json --medium thesis.myschool --mediums my-mediums.json
```

## How to choose

- When the user names the venue, use it. If only "paper" is said without the venue, ask: column width and size differ a lot.
- Single or full width not stated: with up to six nodes, try single column first; more use full width.
- If the same figure goes both into a paper and into slides, produce two versions. The structure file is the same; switch `--medium`. Do not paste the paper version straight into slides; the text will be too small.
- Specs change. Each entry records its source and verification date; `fig doctor` warns when it is over a year old.
