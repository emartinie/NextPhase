import {original,portions,transliterate} from '../../together-languages.js';
import {readPassage} from '../../corpus.js';
import fs from 'node:fs';
import assert from 'node:assert/strict';
globalThis.fetch=async file=>new Response(fs.readFileSync(new URL('../../'+file,import.meta.url)));
const seen=new Set();
for(const [,ref] of portions){
 for(const group of await readPassage(ref)){
 const map=await original(group.book);
 for(const ch of group.chapters)for(const v of ch.verses){
 const key=group.book+' '+ch.chapter+':'+v.verse;
 const source=map.get(key);assert.ok(source,key);const latin=transliterate(source);
 assert.ok(!/[א-תΑ-ω]/u.test(latin),latin);
 seen.add(key);if(['Exodus 2:24','Exodus 1:1','I Peter 1:9','Judges 4:4'].includes(key))console.log(key,latin)
 }
 }
}
assert.equal(seen.size,185);console.log('PASS',seen.size);