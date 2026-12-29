// node tests/together/words.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {original} from '../../together-languages.js';
import {tokens,locations} from '../../together-word-study.js';
const file = path => readFileSync(new URL('../../'+path,import.meta.url));
globalThis.fetch = async path => new Response(file(path));
const read = name => JSON.parse(file('corpus/together-words/'+name+'.json'));
const mapping = read('week13');
const dictionaries = new Map();
const ids = new Set();
let count = 0;
for (const name of ['Exodus','I Peter']) {
  for (const [key,text] of await original(name)) {
    const codes = mapping[key];
    const pieces = tokens(text);
    assert.equal(pieces.join(''),text);
    assert.equal((pieces.length-1)/2,codes.length,key);
    for (const code of codes) {
      count++;
      if (['L','B'].includes(code)) continue;
      const group = code[0]+Math.floor(+code.slice(1)/1000);
      if (!dictionaries.has(group)) dictionaries.set(group,read(group));
      const [lemma,,definition,,refs] = dictionaries.get(group)[code];
      assert.ok(lemma && definition && refs,code);
      ids.add(code);
    }
  }
}
assert.equal(count,2653);
assert.equal(ids.size,666);
assert.equal(mapping['Exodus 2:24'][3],'H5009');
assert.match(read('H5').H5009[3],/H5008/);
assert.ok(locations(read('H5').H5009[4],'Exodus 2:24').includes('Exodus 6:5'));
assert.match(read('G4').G4102[3],/G3982/);
assert.ok(!locations(read('G4').G4102[4],'I Peter 1:9').includes('I Peter 1:9'));
console.log('Verified',count,'word positions and',ids.size,'Strong’s entries.');
