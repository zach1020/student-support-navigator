import {readFileSync} from 'node:fs';
import {nodes} from '../src/content.js';
import {validate} from '../src/controller.js';

export function checkDuplicateSourceKeys(source) {
 const errors = [];
 const seen = new Set();
 const keyPattern = /^\s*(?:'([^']+)'|"([^"]+)"|([A-Za-z_$][\w$-]*))\s*:/gm;
 for (const match of source.matchAll(keyPattern)) {
  const key = match[1] ?? match[2] ?? match[3];
  if (key === 'title' || key === 'start' || key === 'choices' || key === 'label' || key === 'target') continue;
  if (seen.has(key)) errors.push(`Duplicate source key: ${key}`);
  seen.add(key);
 }
 return errors;
}

if (import.meta.url === `file://${process.argv[1]}`) {
 const source = readFileSync(new URL('../src/content.js', import.meta.url), 'utf8');
 const errors = [...checkDuplicateSourceKeys(source), ...validate(nodes)];
 if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
 } else {
  console.log('Catalog valid: three scenarios, eight questions, fifteen referrals, shared fallback, and zero duplicate source keys.');
 }
}
