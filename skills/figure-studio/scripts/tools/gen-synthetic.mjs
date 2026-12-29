// A synthetic architecture figure of N components with CJK labels, grouped ten
// to a boundary, for timing and size benchmarks of the viewer and the engine.
//   node scripts/tools/gen-synthetic.mjs 100 > big100.fig.json
import { fileURLToPath } from 'node:url';

export function syntheticArchitecture(N = 100) {
  const roles = ['service', 'database', 'queue', 'gateway', 'frontend', 'cache', 'worker', 'external'];
  const words = ['\u8ba2\u5355', '\u652f\u4ed8', '\u5e93\u5b58', '\u7528\u6237', '\u98ce\u63a7', '\u7ed3\u7b97', '\u7269\u6d41', '\u63a8\u8350', '\u641c\u7d22', '\u6d88\u606f', '\u8d26\u5355', '\u5ba1\u8ba1', '\u62a5\u8868', '\u914d\u7f6e', '\u9274\u6743', '\u7f51\u5173', '\u7279\u5f81', '\u6a21\u578b', '\u65e5\u5fd7', '\u76d1\u63a7'];
  const G = Math.ceil(N / 10);
  const components = [], boundaries = [], connections = [];
  for (let g = 0; g < G; g++) boundaries.push({ id: `b${g}`, label: `${words[g % 20]}\u57df`, type: 'namespace', members: [] });
  for (let i = 0; i < N; i++) {
    const g = Math.floor(i / 10);
    components.push({ id: `c${i}`, label: `${words[i % 20]}${['\u670d\u52a1', '\u5b58\u50a8', '\u961f\u5217', '\u7f51\u5173', '\u524d\u7aef', '\u7f13\u5b58', '\u4efb\u52a1', '\u5916\u90e8'][i % 8]}${i}`, role: roles[i % 8], note: i % 3 === 0 ? `v${i % 5}.x` : undefined });
    boundaries[g].members.push(`c${i}`);
  }
  for (let i = 1; i < N; i++) connections.push([`c${i - 1 - ((i * 7) % Math.min(i, 9))}`, `c${i}`]);
  for (let i = 0; i < N / 3; i++) connections.push({ from: `c${(i * 13) % N}`, to: `c${(i * 29 + 5) % N}`, kind: 'async' });
  const seen = new Set();
  const edges = connections.filter((e) => { const [a, b] = Array.isArray(e) ? e : [e.from, e.to]; const k = `${a}>${b}`; if (a === b || seen.has(k)) return false; seen.add(k); return true; });
  return { schema: 2, kind: 'architecture', title: `\u5408\u6210\u67b6\u6784 ${N} \u7ec4\u4ef6`, boundaries, components, connections: edges };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) process.stdout.write(JSON.stringify(syntheticArchitecture(Number(process.argv[2] || 100)), null, 1));
