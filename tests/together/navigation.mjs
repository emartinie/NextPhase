// node tests/together/navigation.mjs
import assert from 'node:assert/strict';
import { sharedReference } from '../../together.js';
import { initialStudy, follow, receive, explore, independent } from '../../together-model.js';

assert.equal(sharedReference('Exodus 1:1-1:17'), 'Exodus 1:1–17');
assert.equal(sharedReference('Acts 21:23–26'), 'Acts 21:23–26');
assert.equal(sharedReference('John 1:1-2:3'), 'John 1:1-2:3');
assert.equal(sharedReference(null), undefined);
const first = { sequence: 1, reference: 'James 1:19' };
const next = { sequence: 2, reference: 'Acts 21:23–26' };
const last = { sequence: 3, reference: 'John 3:16' };
const initial = initialStudy('Genesis 1');
assert.equal(receive(initial, first), initial);
const watching = receive(follow(initial, first), next);
assert.equal(watching.reference, next.reference);
assert.equal(receive(watching, first), watching);
const privateStudy = explore(independent(watching), 'Psalm 23:1');
assert.equal(receive(privateStudy, last).reference, 'Psalm 23:1');
assert.equal(follow(privateStudy, last).reference, last.reference);
console.log('Together navigation and weekly reading checks passed.');
