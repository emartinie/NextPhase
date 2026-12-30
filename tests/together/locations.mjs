import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {cardAddress,card,ancient,ancientPosition,books,options,supported} from '../../shared-locations.js';
const root=new URL('../../',import.meta.url);
globalThis.fetch=async path=>({ok:true,json:async()=>JSON.parse(await readFile(new URL(path,root),'utf8'))});
const rule=/^([1-3] |I{1,3} )?[a-zA-Z ]{2,30} [0-9]{1,3}(:[0-9]{1,3}([–-][0-9]{1,3})?)?$/;
let total=0;
for(const type of supported){
 const list=await options(type);
 assert(list.length,type);
 for(const item of list){
   const ref=await cardAddress(type,{...item.data,q:'private',message:'private',token:'private'},item.data.week);
   assert(rule.test(ref)&&ref.length<=60,ref);
   assert.deepEqual((await card(ref,{})).data,item.data,type+ref);
   total++;
 }
 console.log(type,list.length);
}
console.log('Locations',total);
for(const b of await books()){
 const manifest=await (await fetch('./corpus/reference/ancient-library/'+b.item.id+'/'+(b.volume?.file||b.work?.file||'book.json'))).json();
 for(const c of manifest.chapters){
  const r=await ancientPosition({book:b.item.id,work:b.work?.id,volume:b.volume?.id,chapter:c.number,occurrence:manifest.chapters.filter(row=>row.number===c.number).indexOf(c)});
  assert(rule.test(r),r);assert.equal((await ancient(r)).lines.length,c.verses.length);
 }
}
for(const ref of ['Jubilees 1:7','1 Enoch 1:7','Didache 1:7','2 Esdras 3:7'])assert.equal((await ancient(ref)).lines[0].number,7);
await assert.rejects(ancient('2 Esdras 1:7'));
await assert.rejects(ancient('Jubilees 1:999'));
await assert.rejects(card('HG private XX 1',{}));
await assert.rejects(cardAddress('fellowshipChat',{}));
console.log('Literary editions', (await books()).length);
