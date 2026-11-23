import {nodes} from '../src/content.js';
import {validate} from '../src/controller.js';
const errors = validate(nodes);
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log('Catalog valid: three scenarios, eight questions, fifteen referrals and shared fallback.');
