// Run with: node --test scripts/test/guide.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { guide } from '../lib/tools.mjs';

const ALGO = `\u7b97\u6cd5\u6570\u636e\u5e73\u53f0\u67b6\u6784\u8bf4\u660e
\u6574\u4f53\u67b6\u6784\u5206\u4e3a\u7ebf\u4e0a\u4e1a\u52a1\u670d\u52a1\u5c42、\u7b97\u6cd5\u7ba1\u7406\u4e0e\u6a21\u578b\u7279\u5f81\u670d\u52a1\u5c42、\u79bb\u7ebf&\u5b9e\u65f6\u6570\u636e\u8ba1\u7b97\u5c42，\u914d\u5957\u7edf\u4e00\u7684\u7279\u5f81&\u6a21\u578b\u76d1\u63a7\u4f53\u7cfb，\u4f9d\u6258\u5b9e\u65f6\u6570\u636e\u603b\u7ebf\u4e32\u8054\u6570\u636e\u6d41，\u5b9e\u73b0\u7279\u5f81\u751f\u4ea7、\u6a21\u578b\u7ba1\u7406、\u7b97\u6cd5\u4e0b\u53d1、\u7ebf\u4e0a\u63a8\u7406\u5168\u94fe\u8def\u95ed\u73af。
\u4e1a\u52a1\u6d88\u606f\u901a\u8fc7Kafka（\u901a\u90531）\u4e0b\u53d1\u5230\u5b9e\u65f6\u6570\u636e\u603b\u7ebf；Redis\u7279\u5f81\u5e93\u627f\u63a5\u7b2c\u4e09\u65b9\u670d\u52a1\u5b9e\u65f6\u7279\u5f81；Spark-\u6a21\u578b\u4ea7\u51fa\u6a21\u578b\u5b58\u5165HDFS\u6a21\u578b\u5e93。`;

const CASES = [
  [ALGO, { kind: 'architecture', medium: 'web.interactive' }, 'a long system description that mentions a closed loop once'],
  ['\u753b\u4e00\u4e2a\u6570\u636e\u98de\u8f6e：\u7528\u6237\u53cd\u9988 → \u6807\u6ce8 → \u8bad\u7ec3 → \u4e0a\u7ebf → \u53cd\u9988，\u5f62\u6210\u95ed\u73af', { pattern: 'cycle' }, 'a loop is a loop'],
  ['\u8bba\u6587\u6280\u672f\u8def\u7ebf\u56fe，\u4e09\u5c42：\u6570\u636e、\u6a21\u578b、\u5e94\u7528', { pattern: 'layers' }, 'a roadmap stays a pattern'],
  ['\u5fae\u670d\u52a1\u67b6\u6784\u56fe，\u7f51\u5173、\u8ba2\u5355\u670d\u52a1、\u652f\u4ed8\u670d\u52a1、MySQL \u548c Kafka', { kind: 'architecture', medium: 'web.interactive' }, 'plain architecture'],
  ['\u4e0b\u5355\u63a5\u53e3\u7684\u65f6\u5e8f\u56fe，\u8c01\u5148\u8c01\u540e', { kind: 'sequence' }, 'sequence'],
  ['\u8ba2\u5355\u7684\u72b6\u6001\u673a：\u5f85\u652f\u4ed8、\u5df2\u652f\u4ed8、\u5df2\u53d6\u6d88', { kind: 'lifecycle' }, 'state machine'],
  ['RAG \u65b9\u6cd5\u56fe，\u6295 NeurIPS', { pattern: 'pipeline', medium: 'paper.neurips' }, 'a method figure for a venue'],
  ['\u65b9\u6848\u5bf9\u6bd4：\u81ea\u5efa Kafka vs \u4e91\u6d88\u606f\u961f\u5217', { pattern: 'compare' }, 'two options side by side'],
];

test('guide routes requests by the weight of their vocabulary, not the first keyword', async () => {
  for (const [text, want, why] of CASES) {
    const got = await guide(text);
    for (const [k, v] of Object.entries(want)) assert.equal(got[k], v, `${why}: ${k} should be ${v}, got ${got[k]} (${text.slice(0, 40)}…)`);
  }
});

test('guide asks for tiers when an architecture is described in layers', async () => {
  assert.ok((await guide(ALGO)).tiers, 'three named layers');
  assert.equal((await guide('\u5fae\u670d\u52a1\u67b6\u6784\u56fe，\u7f51\u5173、\u8ba2\u5355\u670d\u52a1、\u652f\u4ed8\u670d\u52a1、MySQL \u548c Kafka')).tiers, undefined);
});
