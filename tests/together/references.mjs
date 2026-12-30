import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {corpusReference, passageReference, resolveCorpusReference} from '../../corpus.js';
globalThis.fetch = async path => ({ok:true,json:async()=>JSON.parse(
  await readFile(new URL('../../' + path, import.meta.url),'utf8'))});
const position = {section:'introduction'};
const address = corpusReference('example', position);
position.section = 'changed';
assert.equal(address.position.section,'introduction');
assert.throws(() => corpusReference('../private'));
await assert.rejects(resolveCorpusReference(address));
assert.equal((await resolveCorpusReference(corpusReference('ancient-library/didache',{chapter:2}))).reference,'Didache 2');
assert.equal((await resolveCorpusReference(corpusReference('ancient-library/jubilees',{chapter:1,first:7}))).reference,'Jubilees 1:7');
await assert.rejects(resolveCorpusReference(corpusReference('ancient-library/didache',{chapter:999})));
await assert.rejects(passageReference('Acts 21–22'));
await assert.rejects(passageReference('Acts 21; Numbers 6'));
for (const [input, label] of [['Acts 21:23-21:26','Acts 21:23–26'],['Numbers 6:13-21','Numbers 6:13–21'],
  ['Rev 22','Revelation of John 22'],['Jude 5','Jude 1:5']]) {
  const ref = await passageReference(input);
  assert.equal((await resolveCorpusReference(JSON.parse(JSON.stringify(ref)))).reference,label);
}
console.log('Corpus reference checks passed.');
