import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {checkDuplicateSourceKeys} from '../scripts/validate.mjs';

test('content.js contains no duplicate catalog or resource keys', () => {
 const source = readFileSync(new URL('../src/content.js', import.meta.url), 'utf8');
 assert.deepEqual(checkDuplicateSourceKeys(source), []);
});

test('duplicate source-key check rejects overwritten IDs', () => {
 const sample = `export const nodes = {\n C1: question('A','B','C','fallback'),\n 'C1': question('D','E','F','fallback')\n};`;
 assert.ok(checkDuplicateSourceKeys(sample).some(e => e.includes('Duplicate source key: C1')));
});

test('index.html includes Student Success Hub integration link', () => {
 const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
 assert.ok(html.includes('https://zaeroni.github.io/student-resource-navigator/student-success-hub/'));
 assert.ok(html.includes('Student Success Hub'));
});
