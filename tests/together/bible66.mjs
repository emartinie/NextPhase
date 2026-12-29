import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {bookText} from '../../together-library.js';
import {tokens,locations} from '../../together-word-study.js';
import {transliterate} from '../../together-languages.js';
import {readPassage} from '../../corpus.js';
const root = new URL('../../', import.meta.url);
globalThis.fetch = async path => ({ok:true,json:async()=>JSON.parse(await readFile(new URL(path,root),'utf8'))});
const books = await (await fetch('./corpus/kjv/books.json')).json();
assert.equal(books.length,66);
const dictionary = new Map();
let count=0, tagged=0, plain=0;
for (const book of books) {
  const data=await bookText(book);
  const kjv=await (await fetch('./corpus/kjv/'+book.toLowerCase().replaceAll(' ','')+'.json')).json();
  for (const {chapter,verses} of kjv.chapters) {
    assert.equal((await readPassage(book+' '+chapter))[0].book,book);
    for (const {verse} of verses) {
      const ref=book+' '+chapter+':'+verse;
      if (ref==='Nehemiah 7:68') {assert(!data.has(ref));continue;}
      assert(data.has(ref),ref);
      const [text,ids,lang]=data.get(ref);
      assert.match(lang,/^(H|A|AH|G)$/);
      assert(transliterate(text).length);
      assert.equal(tokens(text).length,ids.length*2+1,ref);
      count++;
      for (const id of ids) {
        if(!id){plain++;continue;}
        tagged++;
        const file=id[0]+Math.floor(Number(id.slice(1))/100);
        if (!dictionary.has(file)) dictionary.set(file,await (await fetch('./corpus/original66/'+file+'.json')).json());
        const entry=dictionary.get(file)[id];
        assert(entry?.[2],id);
        if (!entry.refs) entry.refs=new Set(locations(entry[4],''));
        assert(entry.refs.has(ref),ref+' '+id);
      }
    }
  }
}
assert.equal(count,31101);
console.log({count,tagged,plain});
