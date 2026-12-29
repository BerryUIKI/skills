// Small commands: doctor, guide, listings, fonts.
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { listStyles, loadStyle, loadMediums, loadMedium, FONT_DOWNLOADS, downloadedFontPath, installFont, fontCacheDir, ASSETS_DIR, STYLES_DIR } from './store.mjs';
import { findBrowser, browserHint } from './browser.mjs';
import { PATTERNS } from './ir.mjs';
import { DIAGRAM_KINDS } from '../core/schema.mjs';
import { VERSION } from './engine.mjs';

const pad = (s, n) => String(s).padEnd(n);

export async function doctor() {
  const rows = [];
  const add = (name, ok, detail, optional = false) => rows.push({ name, ok, detail, optional });
  const major = Number(process.versions.node.split('.')[0]);
  add('node', major >= 18, `v${process.versions.node}${major >= 18 ? '' : ' (need 18 or newer)'}`);
  const styles = listStyles();
  const broken = [];
  for (const s of styles) {
    try {
      const r = loadStyle(s.id);
      for (const t of Object.values(r.style.type)) { const f = r.style.fonts[t.font]; if (!r.faces[f.metrics]) throw new Error(`no width table for ${f.metrics}`); }
      if (!existsSync(path.join(STYLES_DIR, s.id, 'STYLE.md'))) throw new Error('STYLE.md missing');
    } catch (err) { broken.push(`${s.id}: ${err.message}`); }
  }
  add('styles', broken.length === 0, broken.length ? broken.join('; ') : `${styles.length} packs load (${styles.map((s) => s.id).join(', ')})`);
  const table = loadMediums();
  const ids = Object.keys(table.mediums);
  const today = Date.now();
  const stale = ids.filter((id) => { const m = loadMedium(id); return m.verified && today - Date.parse(m.verified) > 365 * 864e5; });
  const unverified = ids.filter((id) => loadMedium(id).status === 'unverified');
  add('mediums', true, `${ids.length} mediums${unverified.length ? `; not checked against the publisher: ${unverified.join(', ')}` : ''}${stale.length ? `; older than a year, re-check: ${stale.join(', ')}` : ''}`);
  const bundled = path.join(ASSETS_DIR, 'fonts', 'PatrickHand-Regular.ttf');
  add('handwriting font (Latin)', existsSync(bundled), existsSync(bundled) ? 'Patrick Hand, bundled' : 'assets/fonts/PatrickHand-Regular.ttf is missing');
  const cjk = downloadedFontPath('xiaolai');
  add('handwriting font (Chinese)', !!cjk, cjk ? `Xiaolai ${FONT_DOWNLOADS.xiaolai.version} at ${cjk}` : `not installed; Chinese in hand-drawn styles falls back to a system brush font as live text. Install (22 MB, OFL): node scripts/fig.mjs fonts install xiaolai --yes`, true);
  const browser = findBrowser();
  add('browser for PDF and PNG', !!browser, browser ?? browserHint(), true);
  // The viewer is assembled from its markup, styles, script and the worker runtime.
  const viewerParts = ['reader.html', 'reader.css', 'reader.js', 'viewer-runtime.js'].map((f) => path.join(ASSETS_DIR, f));
  const viewerMissing = viewerParts.filter((f) => !existsSync(f)).map((f) => `assets/${path.basename(f)}`);
  const viewerOk = viewerMissing.length === 0;
  add('viewer template (html)', viewerOk, viewerOk ? `${Math.round(viewerParts.reduce((n, f) => n + statSync(f).size, 0) / 1024)} KB in 4 files` : `${viewerMissing.join(', ')} missing`);
  const can = (ok) => (ok ? 'yes' : 'no');
  const formats = { svg: true, html: viewerOk, pptx: true, drawio: true, excalidraw: true, pdf: !!browser, png: !!browser };
  const ok = rows.every((r) => r.ok || r.optional);
  const text = [
    `Figure Studio ${VERSION}`,
    ...rows.map((r) => `  ${r.ok ? 'ok  ' : r.optional ? 'opt ' : 'FAIL'} ${pad(r.name, 28)} ${r.detail}`),
    '',
    `  formats  ${Object.entries(formats).map(([k, v]) => `${k}:${can(v)}`).join('  ')}`,
    `  kinds    ${DIAGRAM_KINDS.filter((k) => !['pipeline', 'layers', 'cycle', 'compare'].includes(k)).join(', ')} (schema 2)`,
    `  patterns ${PATTERNS.join(', ')}`,
    '  network  never used unless you run "fonts install"; nothing is collected',
  ].join('\n');
  return { ok, version: VERSION, checks: rows, formats, text };
}

// Keyword routing for "which pattern, medium and style fits this request".
const RULES = {
  // Schema 2 kinds win over the generic patterns: a sequence diagram is never a pipeline.
  kind: [
    ['sequence', /\u65f6\u5e8f|\u5e8f\u5217\u56fe|\u8c03\u7528\u94fe|\u63e1\u624b|sequence|\u8bf7\u6c42.*\u987a\u5e8f|\u8c01\u5148\u8c01\u540e|\u4ea4\u4e92\u987a\u5e8f/i, 'who calls whom, in order'],
    ['erd', /\bER\b|ER ?\u56fe|\u5b9e\u4f53\u5173\u7cfb|\u8868\u7ed3\u6784|\u6570\u636e\u5e93\u8bbe\u8ba1|schema \u8bbe\u8ba1|erd|entity.?relation|\u4e3b\u5916\u952e/i, 'tables, columns and keys'],
    ['class', /\u7c7b\u56fe|uml|class diagram|\u7ee7\u627f\u5173\u7cfb|\u63a5\u53e3.*\u5b9e\u73b0/i, 'types, members and their relations'],
    ['lifecycle', /\u72b6\u6001\u673a|\u72b6\u6001\u6d41\u8f6c|\u751f\u547d\u5468\u671f|state ?machine|lifecycle|\u72b6\u6001\u56fe/i, 'states and the transitions between them'],
    ['workflow', /\u6cf3\u9053|\u5ba1\u6279\u6d41|swim ?lane|ci\/?cd|runbook|\u5e94\u6025\u9884\u6848|\u4e1a\u52a1\u6d41\u7a0b|workflow/i, 'steps in lanes by who does them'],
    ['waterfall', /\u7011\u5e03|\u8017\u65f6|trace|span|\u706b\u7130|\u8c03\u7528\u8017\u65f6|latency breakdown|waterfall/i, 'where the time of one request went'],
    ['timeline', /\u65f6\u95f4\u7ebf|\u65f6\u95f4\u8f74|\u590d\u76d8|\u6545\u969c\u65f6\u95f4|\u91cc\u7a0b\u7891|\u7248\u672c\u53f2|timeline|incident|postmortem|\u53d1\u5c55\u5386\u7a0b/i, 'events on a real time axis'],
    ['dataflow', /\u6570\u636e\u6d41|\u6570\u636e\u8840\u7f18|etl|\u8840\u7f18|lineage|data ?flow|\u6570\u636e\u7ba1\u9053|\u7279\u5f81\u5de5\u7a0b/i, 'data moving through stages'],
    ['c4', /\bc4\b|\u7cfb\u7edf\u4e0a\u4e0b\u6587|\u5bb9\u5668\u56fe|component view|\u4e0b\u94bb/i, 'people, systems, containers, components'],
    ['quadrant', /\u8c61\u9650|\u56db\u8c61\u9650|\u4f18\u5148\u7ea7\u77e9\u9635|quadrant|2x2|\u9009\u578b\u5b9a\u4f4d/i, 'items placed on two axes'],
    ['mindmap', /\u601d\u7ef4\u5bfc\u56fe|\u8111\u56fe|mind ?map|\u77e5\u8bc6\u56fe\u8c31|\u8bfe\u7a0b\u5927\u7eb2/i, 'ideas branching from a centre'],
    ['multipanel', /\u591a\u5b50\u56fe|\(a\)|（a）|\u5b50\u56fe|subfigure|multi.?panel/i, 'a figure with (a)(b)(c) panels'],
    ['architecture', /\u67b6\u6784|\u5fae\u670d\u52a1|\u90e8\u7f72|\u62d3\u6251|\u57fa\u7840\u8bbe\u65bd|architecture|infra|vpc|k8s|kubernetes|\u670d\u52a1.*\u4f9d\u8d56|\u4ed3\u5e93.*\u7ed3\u6784|\u4ee3\u7801\u5e93|repo|\u4e2d\u95f4\u4ef6|\u670d\u52a1\u5c42|\u5b58\u50a8\u5c42|\u7f51\u5173|kafka|redis|hbase|hive|spark|flink|storm|mysql|postgres|mongodb|elasticsearch|nginx|\u6d88\u606f\u961f\u5217|\u6570\u636e\u603b\u7ebf/i, 'systems, services and their boundaries'],
  ],
  screen: /\u4ea4\u4e92|\u53ef\u70b9\u51fb|\u70b9\u5f00|\u70b9\u51fb|\u63a2\u7d22|html|\u7f51\u9875|\u94fe\u63a5|wiki|\u8bc4\u5ba1|review|\u6e90\u7801|\u4ee3\u7801\u4ed3\u5e93|\u4ed3\u5e93|repo|codebase/i,
  pattern: [
    ['layers', /\u6280\u672f\u8def\u7ebf|\u8def\u7ebf\u56fe|\u5206\u5c42|\u5c42\u6b21|\u67b6\u6784\u5c42|layer|stack|roadmap|\u4f53\u7cfb\u7ed3\u6784|\u603b\u4f53\u6846\u67b6/i, 'stacked bands read top to bottom'],
    ['cycle', /\u5faa\u73af|\u95ed\u73af|\u98de\u8f6e|\u8fed\u4ee3|loop|cycle|flywheel|\u53cd\u9988\u56de\u8def/i, 'the last step feeds the first'],
    ['compare', /\u5bf9\u6bd4|\u6bd4\u8f83|\bvs\b|versus|\u4f18\u52a3|\u524d\u540e|\u5dee\u5f02|compar/i, 'two or more options side by side'],
    ['tree', /\u601d\u7ef4\u5bfc\u56fe|\u5206\u7c7b|\u5c42\u7ea7|\u6811|taxonomy|mind ?map|tree|\u7ec4\u7ec7\u7ed3\u6784|\u62c6\u89e3|\u5206\u89e3/i, 'parents and children'],
    ['pipeline', /\u6d41\u7a0b|\u65b9\u6cd5\u56fe|\u6846\u67b6\u56fe|\u7ba1\u7ebf|pipeline|workflow|\u65b9\u6cd5\u603b\u89c8|overview|method|\u6b65\u9aa4|\u6d41\u6c34\u7ebf|\u7cfb\u7edf\u56fe|\u6570\u636e\u6d41/i, 'a main line from input to output'],
  ],
  medium: [
    ['paper.nature.double', /nature/i], ['paper.science.2col', /\bscience\b/i], ['paper.ieee.double', /ieee|trans\b/i], ['paper.cell.double', /\bcell\b/i],
    ['paper.neurips', /neurips|nips|iclr/i], ['paper.icml.double', /icml/i], ['paper.cvpr.double', /cvpr|iccv|eccv/i], ['paper.acl.double', /\bacl\b|emnlp|naacl/i],
    ['grant.nsfc', /\u56fd\u81ea\u7136|\u57fa\u91d1|\u7533\u8bf7\u4e66|nsfc|\u6807\u4e66/i], ['thesis.cn', /\u5b66\u4f4d\u8bba\u6587|\u6bd5\u4e1a\u8bba\u6587|\u7855\u58eb\u8bba\u6587|\u535a\u58eb\u8bba\u6587|thesis/i],
    ['slide.16x9', /ppt|\u5e7b\u706f|slide|keynote|\u6c47\u62a5|\u7b54\u8fa9|\u6f14\u8bb2|deck/i], ['social.xhs', /\u5c0f\u7ea2\u4e66|xhs|rednote/i], ['social.wechat', /\u516c\u4f17\u53f7|\u63a8\u6587|\u5fae\u4fe1/i],
    ['doc.readme', /readme|github/i], ['doc.inline', /\u6587\u6863|\u535a\u5ba2|blog|doc|notion|\u98de\u4e66|\u8bed\u96c0/i],
  ],
  style: [
    ['sketch-marker', /\u624b\u7ed8|sketch|hand.?drawn|excalidraw|\u8349\u56fe/i], ['whiteboard', /\u767d\u677f|whiteboard|\u8bb0\u53f7\u7b14/i], ['notebook', /\u7b14\u8bb0|\u624b\u8d26|notebook|\u65b9\u683c/i],
    ['print-grayscale', /\u9ed1\u767d|\u7070\u5ea6|\u6253\u5370|grayscale|black.?and.?white/i], ['console-dark', /\u7ec8\u7aef|terminal|\u63a7\u5236\u53f0|console|\u9ed1\u5ba2|hacker/i], ['product-dark', /\u6df1\u8272|\u6697\u8272|dark ?mode|\bdark\b/i], ['product-light', /\u6d45\u8272|\u4eae\u8272|light ?mode|\u4ea7\u54c1\u98ce/i],
    ['editorial-hairline', /\u7b80\u6d01|\u6781\u7b80|\u6742\u5fd7|editorial|minimal|\u7ec6\u7ebf/i], ['journal-plain', /\u671f\u520a|journal|\u6734\u7d20/i], ['ml-paper-pastel', /\u8bba\u6587|paper|\u9876\u4f1a|\u67d4\u548c|pastel/i],
  ],
};

export async function guide(text) {
  const { pickStyles } = await import('./engine.mjs');
  const q = String(text ?? '');
  const hit = (rules) => rules.find(([, re]) => re.test(q));
  // How strongly a rule speaks for the request: distinct places it matches.
  // A long system description names its architecture and middleware many times
  // and mentions a closed loop once; the first hit alone would route it to a
  // loop diagram.
  const strength = (re) => (re ? (q.match(new RegExp(re.source, re.flags.includes('g') ? re.flags : `${re.flags}g`)) ?? []).length : 0);
  const strongest = (rules) => rules.map((r, i) => ({ r, n: strength(r[1]), i })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n || a.i - b.i)[0]?.r;
  const pat = hit(RULES.pattern), med = hit(RULES.medium), sty = hit(RULES.style);
  // Method figures and roadmaps stay patterns even when they mention a system,
  // unless the system vocabulary clearly outweighs the pattern word.
  const kindHit = strongest(RULES.kind);
  const generic = kindHit && !/sequence|erd|class|lifecycle|workflow|waterfall|timeline/.test(kindHit[0]);
  const patternWins = pat && ['layers', 'cycle', 'compare'].includes(pat[0]) && generic && strength(pat[1]) >= strength(kindHit[1]);
  const kind = kindHit && !patternWins ? kindHit : null;
  const screen = RULES.screen.test(q);
  const paperNoColumn = med && /^paper\./.test(med[0]) && !/\u5355\u680f|\u53cc\u680f|\u901a\u680f|single|double|column|\u680f/i.test(q);
  const widthSaid = /\u5355\u680f|single.?col/i.test(q);
  let mediumId = med?.[0] ?? null;
  if (mediumId && widthSaid) mediumId = mediumId.replace(/\.double$/, '.single').replace(/\.2col$/, '.1col');
  // Engineering kinds with no stated destination, or any request to click and explore, go to the screen.
  const toScreen = !mediumId && (screen || (kind && kind[0] !== 'multipanel'));
  if (toScreen) mediumId = 'web.interactive';
  const medium = loadMedium(mediumId ?? 'doc.inline');
  const styles = sty ? [sty[0], ...pickStyles(medium).filter((s) => s !== sty[0])].slice(0, 3) : pickStyles(medium);
  const ask = [];
  if (!mediumId) ask.push('Where will the figure go? (screen / interactive HTML, journal and column width, slide, README, Chinese social platforms ...)');
  else if (paperNoColumn) ask.push(`Single column or full width? Defaulting to ${medium.name}.`);
  if (/\u8bba\u6587|paper/i.test(q) && !med) ask.push('Which venue? Column width and font limits differ between them.');
  const sourcesWanted = /\u6e90\u7801|\u4ee3\u7801|\u4ed3\u5e93|repo|codebase|\u884c\u53f7/i.test(q);
  // A description that splits the system into named layers wants tiers.
  const layered = kind?.[0] === 'architecture' && /\u5206\u4e3a.{0,60}\u5c42|[\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d\u5341\u4e24\d]\s*\u5c42|\u5206\u5c42|tiers?\b|layered/i.test(q);
  const out = kind
    ? { schema: 2, kind: kind[0], kindWhy: kind[2], readNext: ['references/families/README.md', `references/families/${kind[0]}.md`] }
    : { schema: 1, pattern: pat?.[0] ?? 'pipeline', patternWhy: pat?.[2] ?? 'default: a main line from input to output', readNext: [`references/patterns/${pat?.[0] ?? 'pipeline'}.md`] };
  const track = medium.unbounded ? 'screen' : 'publish';
  return {
    ...out,
    track, trackWhy: track === 'screen' ? 'one viewer file (<name>.html); the reader can change style and format inside the page' : 'the viewer (<name>.html) plus SVG in the first suitable style that passes; the user picks style and format in the page and copies the command for the PDF/PNG',
    medium: medium.id, mediumName: medium.name, mediumGuessed: !med, mediumStatus: medium.status, mediumCaveat: medium.caveat ?? null,
    limits: medium.unbounded ? { width: 'grows with the content', label: `${medium.type.label.join('–')} ${medium.unit}` } : { width: `${medium.width} ${medium.unit}`, label: `${medium.type.label.join('–')} ${medium.unit}`, smallestText: `${medium.type.min} ${medium.unit}`, fonts: medium.fonts?.names ?? 'any', greyscale: medium.color?.gray ?? 'off' },
    styles, styleNamed: sty?.[0] ?? null,
    ...(layered ? { tiers: 'The request names layers. List the top-level boundaries of each layer under "tiers", top to bottom (references/families/architecture.md).' } : {}),
    ...(sourcesWanted ? { sources: 'Read the code first; bind nodes with "sources" and a "repository" revision, then pass --repo-root <repo>.' } : {}),
    ask: ask.length ? ask : null,
    command: track === 'screen'
      ? `node scripts/fig.mjs finalize <fig.json>${medium.id === 'web.interactive' ? '' : ` --medium ${medium.id}`}${sty ? ` --style ${sty[0]}` : ''}${sourcesWanted ? ' --repo-root <repo>' : ''} --json`
      : `node scripts/fig.mjs finalize <fig.json> --medium ${medium.id}${sty ? ` --style ${sty[0]}` : ''} --json`,
  };
}

export async function stylesTable() {
  const rows = listStyles().map((s) => ({ id: s.id, name: s.name, family: s.family, pen: s.pen, fonts: s.fonts, dark: s.dark || undefined }));
  const text = ['style                 family        pen       fonts', ...rows.map((r) => `${pad(r.id, 21)} ${pad(r.family, 13)} ${pad(r.pen, 9)} ${pad(r.fonts.join('+'), 12)} ${r.name}`), '', 'Read styles/<id>/STYLE.md before using or adapting a style. references/styles/INDEX.md says how to choose.'].join('\n');
  return { rows, text };
}

export async function mediumsTable({ mediums } = {}) {
  const table = loadMediums(typeof mediums === 'string' ? mediums : undefined);
  const rows = Object.keys(table.mediums).map((id) => {
    const m = loadMedium(id, { extraFile: typeof mediums === 'string' ? mediums : undefined });
    return { id, name: m.name, unit: m.unit, width: m.width, maxHeight: m.maxHeight ?? null, canvas: m.canvas ?? null, label: m.type.label, min: m.type.min, fonts: m.fonts?.names ?? null, gray: m.color?.gray, status: m.status, verified: m.verified };
  });
  const text = ['medium                  width        labels      floor  status      name', ...rows.map((r) => `${pad(r.id, 23)} ${pad(`${r.width} ${r.unit}`, 12)} ${pad(r.label.join('–'), 11)} ${pad(r.min, 6)} ${pad(r.status, 11)} ${r.name}`),
    '', `aliases: ${Object.entries(table.aliases).map(([k, v]) => `${k}→${v}`).join(', ')}`, 'Any width: --medium <id> --width 120mm. Your own mediums: --mediums my-mediums.json (same shape as assets/mediums.json).'].join('\n');
  return { rows, text };
}

export async function fontsCommand(pos, flags) {
  if (pos[0] === 'install') {
    const id = pos[1] ?? 'xiaolai';
    const spec = FONT_DOWNLOADS[id];
    if (!spec) throw new Error(`Unknown font "${id}". Known: ${Object.keys(FONT_DOWNLOADS).join(', ')}`);
    if (downloadedFontPath(id)) return { installed: true, already: true, id, path: downloadedFontPath(id), version: spec.version };
    if (!flags.yes && !flags.from) {
      return { installed: false, needsConsent: true, id, about: `${spec.label} (${spec.name}) ${spec.version}, ${spec.license}, ${(spec.size / 1048576).toFixed(1)} MB`, from: spec.url, to: fontCacheDir(), sha256: spec.sha256, ask: 'Ask the user before downloading. Then run this command again with --yes. Offline: download the file yourself and pass --from <file>; the hash is checked either way.' };
    }
    return { installed: true, ...(await installFont(id, { from: typeof flags.from === 'string' ? flags.from : undefined })) };
  }
  return {
    cache: fontCacheDir(),
    bundled: [{ name: 'Patrick Hand', file: 'assets/fonts/PatrickHand-Regular.ttf', license: 'OFL-1.1', use: 'Latin text in hand-drawn styles, drawn as outlines' }],
    onDemand: Object.entries(FONT_DOWNLOADS).map(([id, f]) => ({ id, name: f.name, version: f.version, license: f.license, sizeMB: Number((f.size / 1048576).toFixed(1)), installed: !!downloadedFontPath(id), homepage: f.homepage })),
    note: 'With Xiaolai installed, hand-drawn styles draw Chinese and Latin text from that one font, as outlines. Without it, Latin uses Patrick Hand and Chinese stays live text in a system brush font; the receipt says so.',
  };
}

export { readFileSync };
