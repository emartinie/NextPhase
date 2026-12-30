// Public resource navigation only. The service receives an address, never the local frame.
import { getAncientCatalog, getAncientText, getResearch, getLearningIndex, getReferenceSamples,
  getFunctionalReferenceData, getCalendarSchedules, readPassage, passageReference } from './corpus.js?v=whole1';

const clean = s => String(s || '').trim().toLowerCase().replace(/[^\p{L}\d]+/gu,'');
const labels=new Map(), cache=new Map();
function cached(key,fn){
  if(!cache.has(key))cache.set(key,Promise.resolve().then(fn).catch(e=>{cache.delete(key);throw e}));
  return cache.get(key);
}
function json(path){
  return cached(path,async()=>{
    const r=await fetch('./corpus/'+path+'.json');
    if(!r.ok)throw Error('Resource catalog unavailable. Retry when connected.');
    return r.json();
  });
}
// Compact deterministic catalog keys fit the existing service. Resolve only
// against local catalog entries, never treat an incoming code as a file or URL.
function code(value){
  let n=0;
  for(const c of value)n=(Math.imul(n,31)+c.charCodeAt(0))>>>0;
  let result='';
  do{result+=String.fromCharCode(65+n%26);n=Math.floor(n/26)}while(n);
  return result;
}
const unavailable=()=>{throw Error('This location is unavailable in this edition. Choose another reading.')};
function unique(items,fn){
  const hits=items.filter(fn);
  return hits.length===1?hits[0]:unavailable();
}
const names={'1-enoch':'1 Enoch','1-clement':'1 Clement','4-ezra':'Fourth Ezra','didache':'Didache',
  jubilees:'Jubilees','psalms-solomon':'Psalms of Solomon','shepherd-hermas':'Shepherd of Hermas',
  'testaments-twelve-patriarchs':'Twelve Patriarchs'};
export async function books(){
  return cached('books',async()=>{
    const items=(await getAncientCatalog()).items;
    const rows=[];
    for(const item of items){
      if(names[item.id]){
        rows.push({item,name:names[item.id],title:item.id==='4-ezra'?'4 Ezra':names[item.id]});
      }else if(['philo','josephus','tacitus','suetonius'].includes(item.id)){
        const manifest=await getAncientText(item.id);
        for(const work of manifest.works)for(const volume of work.volumes||[null]){
          const name='Library '+code([item.id,work.id,volume?.id].join('/'));
          const title=work.title+(volume?' '+volume.title:'');
          rows.push({item,work,volume,title,name});
        }
      }
    }
    if(new Set(rows.map(r=>r.name)).size!==rows.length)unavailable();
    return rows;
  });
}
export async function ancient(input){
  const m=/^(.+?)\s+(\d{1,3})(?::(\d{1,3})(?:[–-](\d{1,3}))?)?$/.exec(input);
  if(!m)return null;
  const part=/ Part ([A-Z])$/.exec(m[1]);
  if(part)m[1]=m[1].slice(0,-7);
  const alias=clean(m[1]);
  if(!/^library /i.test(m[1]) && !Object.values(names).some(name=>clean(name)===alias)
    && !['enoch','ienoch','firstenoch','firstclement','iclement','jub','2esdras','iiesdras','4ezra','thebookofjubilees','testamentstwelvepatriarchs','shepherdhermas','psalmssolomon'].includes(alias))return null;
  const aliases={enoch:'1enoch',ienoch:'1enoch',firstenoch:'1enoch',firstclement:'1clement',iclement:'1clement',jub:'jubilees', '2esdras':'4ezra',iiesdras:'4ezra'};
  const key=aliases[alias]||alias;
  const matches=(await books()).filter(b=>[b.name,b.title,...(!b.work?[b.item.id,b.item.title]:[])].some(x=>clean(x)===key));
  if(!matches.length)return null;
  const b=unique(matches,()=>true);
  const edition=await getAncientText(b.item.id,b.volume?.file||b.work?.file);
  const source=['2esdras','iiesdras'].includes(alias);
  const chapters=edition.chapters.filter(c=>Number(source?c.sourceChapter:c.number)===+m[2]);
  const occurrence=part?part[1].charCodeAt(0)-65:0;
  const chapter=chapters[occurrence];
  if(!chapter)unavailable();
  const first=+m[3], last=+(m[4]||m[3]);
  const lines=m[3]?chapter.verses.filter(v=>v.number>=first&&v.number<=last):chapter.verses;
  if(!lines.length||m[3]&&(+lines[0].number!==first||+lines.at(-1).number!==last))unavailable();
  const tail=' '+chapter.number+(first?':'+first+(last!==first?'–'+last:''):'');
  const segment=chapters.length>1?' Part '+String.fromCharCode(65+occurrence):'';
  const ref=b.name+segment+tail, label=b.title+tail+segment;
  labels.set(ref,label);
  const attribution=[b.item.id==='4-ezra'?'2 Esdras '+chapter.sourceChapter:null,
    edition.translator||edition.author||b.item.edition,edition.originalPublication,edition.authorityNotice||b.item.description].filter(Boolean).join(' · ');
  return {ref,label,attribution,book:b.item.id,chapter:chapter.number,lines,
    route:{type:'ancientRead',data:{occurrence,book:b.item.id,work:b.work?.id,volume:b.volume?.id,chapter:String(chapter.number),verse:first?String(first):''}}};
}
export async function ancientPosition({book,work,volume,chapter,verse,occurrence=0}){
  const b=unique(await books(),b=>b.item.id===book&&b.work?.id===(work||undefined)&&b.volume?.id===(volume||undefined));
  return (await ancient(b.name+(occurrence?' Part '+String.fromCharCode(65+occurrence):'')+' '+chapter+(verse?':'+verse:'')))?.ref||unavailable();
}

export const hubs=('weeks tools law people learningTools learningPaths learningArticles topicalTeachings jesus origins sourcesLibrary researchBacklog listenShelf ancientLibrary preparednessTools practicePlan practiceListen practiceReadback prepResearch commonGround fellowshipActions learningActions preparednessActions fellowshipCommunities').split(' ');
export const weekly='days weeklyText outline commentary resources listen archive'.split(' ');
const context='sefaria referenceLibrary referenceCommentary dictionary dictionaryEntry translation research alignment nt'.split(' ');
const detail='visualTeachings games assessments originsDetail intertext covenant commandment person teaching debate article learningArticle learningJourney listenArticle ancientDetail prepLibrary prepDocument prepRadio prepMap prepPrayer commonGroundBriefing referenceResource calendar calendarEvent omerCount sukkotCount sacredTime fallFeasts languageLab'.split(' ');
export const supported=new Set([...hubs,...weekly,...context,...detail]);
const wire=/^HG ([A-Za-z]+) ([A-Z]+)(?: ([A-Z]+))? (\d{1,3})(?::(\d{1,3})(?:[–-](\d{1,3}))?)?$/;
export const isCard=ref=>wire.test(ref);
export const titleFor=ref=>labels.get(ref)||(isCard(ref)?'HomeGroups resource':ref);
async function options(type){
  return cached('options/'+type,async()=>{
    const list=[];
    function add(data={},label=''){
      const key=code(JSON.stringify(data));
      list.push({data,label,key});
    }
    if(type==='visualTeachings'){
      for(const item of (await json('learning/presentations')).presentations)if(!list.some(r=>r.data.presentation===item.title))add({presentation:item.title},item.title);
    }else if(type==='games'){
      const {GAMES}=await import('./game-rules.js');
      add();for(const [game,item] of Object.entries(GAMES))add({game},item.name+' · local play');
    }else if(type==='originsDetail'){
      const {originsNotes}=await json('learning/topical');
      for(const [key,note] of Object.entries(originsNotes))add({key},note.title);
    }else if(type==='assessments'){
      add();
      for(const q of await json('learning/nt-questions'))add({questionId:q.id},q.id);
    }else if(type==='intertext'){
      add();
      const pairs=await json('reference/intertext');
      pairs.forEach((pair,i)=>add({comparison:String(i+1)},(pair.nt?.text||'').split('"')[0].trim().slice(0,48)+' · '+(i+1)));
    }else if(hubs.includes(type)||context.includes(type))add();
    else if(type==='days'){
      for(let week=1;week<=52;week++)for(let day=1;day<=7;day++)add({week,day},'Week '+week+' · Day '+day);
    }else if(weekly.includes(type)){
      for(let week=1;week<=52;week++)for(const language of type==='weeklyText'?['english','hebrew','greek']:[''])
        add({week,...(language?{language}:{})},'Week '+week+(language?' · '+language:''));
    }else if(type==='languageLab'){
      for(const language of ['greek','hebrew']){
        add({language},language);
        (await json('learning/alphabets'))[language].forEach((letter,i)=>add({language,letter:String(i+1)},language+' · '+letter.name));
      }
    }else if(type==='ancientDetail'){
      for(const item of (await getAncientCatalog()).items)add({book:item.id},item.title);
    }else if(type==='article'){
      for(const item of (await getResearch()).investigations.filter(i=>i.publicationStatus==='published'))add({id:item.id},item.title);
    }else if(type==='learningJourney'||type==='learningArticle'){
      const index=await getLearningIndex();
      if(type==='learningArticle'){
        for(const item of index.articles)add({file:item.file},item.title);
      }else for(const item of index.journeys.filter(i=>i.available)){
        add({journey:item.id},item.title);
        const {getLearningJourney}=await import('./corpus.js?v=whole1');
        for(const step of (await getLearningJourney(item.file)).steps)add({journey:item.id,step:step.id},item.title+' · '+step.title);
      }
    }else if(type==='listenArticle'){
      for(const item of (await getReferenceSamples()).listen)add({id:item.id},item.title);
    }else if(type==='covenant'){
      for(const item of await json('study-tools/covenants/covenants'))add({covenant:item.id},item.shortTitle||item.title);
    }else if(type==='commandment'){
      const counts=new Map();
      for(const item of await json('study-tools/commandments/commandments')){
        const n=(counts.get(item.id)||0)+1;counts.set(item.id,n);
        add({id:String(item.id)+(n>1?'-'+n:'')},item.code+' · '+item.title);
      }
    }else if(['person','teaching','debate'].includes(type)){
      const archive=await json('people/teaching-archive');
      const teachers=archive.teachers.filter(t=>t.enabled&&!t.placeholder&&t.videos?.length);
      if(type==='person')for(const p of [...(await json('people/scholars')).scholars,...teachers])add({id:p.id},p.name);
      if(type==='debate')for(const d of archive.debates.filter(d=>d.enabled&&/^[\w-]{11}$/.test(d.youtubeId)))add({debate:d.id},d.title);
      if(type==='teaching')for(const t of teachers)t.videos.forEach((v,i)=>add({id:t.id,video:String(i+1)},v.title||t.name));
    }else if(type==='commonGroundBriefing'){
      for(const item of (await json('preparedness/common-ground')).briefings)add({id:item.id},item.headline);
    }else if(type==='prepDocument'||type==='prepLibrary'){
      const catalog=await json('preparedness/be-ready-catalog');
      if(type==='prepDocument')for(const item of catalog.files)add({id:item.id},item.pdfTitle||item.name);
      else{
        add();
        const {featured}=await import('./preparedness-resources.js');
        for(const [name,,category] of featured)add({category},name);
        for(const folder of Object.keys(catalog.folderMap))add({folder},folder);
      }
    }else if(['prepMap','prepPrayer','prepRadio'].includes(type)){
      add();
      const {zones}=await import('./preparedness-resources.js');
      for(const zone of Object.keys(zones))add({zone},zone);
    }else if(type==='referenceResource'){
      for(const r of (await getFunctionalReferenceData()).resources.filter(r=>r.readable))add({id:r.id},r.displayTitle||r.title);
    }else if(type==='calendar'||type==='calendarEvent'){
      const cal=await getCalendarSchedules();
      for(const model of Object.keys(cal.models)){
        if(type==='calendar')add({model},model);
        else for(const [event,title] of cal.events)add({model,event},title+' · '+model);
      }
    }else if(type==='fallFeasts'){
      add();for(const phase of Object.keys((await getCalendarSchedules()).fall.phases))add({phase},phase);
    }else if(type==='sacredTime'){
      add();for(const i of (await json('research/calendar')).entries)add({countDay:i.id},i.title);
    }else if(['omerCount','sukkotCount'].includes(type)){
      add();for(let i=0;i<=(type==='omerCount'?49:7);i++)add({countDay:String(i)},'Day '+i);
    }
    return list;
  });
}
export async function cardAddress(type,data={},week){
  if(!supported.has(type))unavailable();
  const d={...data,week};
  if(type==='days')d.day=d.day||1;
  if(type==='article'&&!d.id)d.id=d.item?.id||(await getResearch()).investigations.find(i=>i.file===d.file)?.id;
  if(type==='languageLab')d.language=d.language||'hebrew';
  if(type==='calendar'||type==='calendarEvent')d.model=d.model||'Hillel';
  const matches=(await options(type)).filter(({data})=>Object.entries(data).every(([k,v])=>String(d[k])===String(v)));
  const item=matches.sort((a,b)=>Object.keys(b.data).length-Object.keys(a.data).length)[0];
  if(!item)unavailable();
  let suffix=' 1';
  const ref=type==='intertext'?d.from:type==='nt'&&d.book?d.book+' '+d.chapter:d.ref;
  if(['article','learningArticle'].includes(type)&&d.anchor){
    suffix=' '+code(d.anchor)+' 1';
  }else if(type==='referenceResource'&&d.entry){
    const entry=String(d.entry);
    if(!/^[HG]?\d{1,8}$/i.test(entry))unavailable();
    suffix=' '+(entry.match(/^[HG]/i)?.[0]?.toUpperCase()||'N')+' '+String(parseInt(entry.replace(/\D/g,''))).padStart(9,'0').replace(/(...)(...)(...)/,'$1:$2-$3');
  }else if((context.includes(type)||type==='referenceResource'||type==='intertext'&&!item.data.comparison)&&ref){
    let address;
    try{address=await passageReference(ref);}
    catch(error){
      if(type==='sefaria')return 'HG '+code(type)+' '+item.key+' 1';
      throw error;
    }
    const {id,position:p}=address;
    suffix=' '+code(id)+' '+p.chapter+(p.first?':'+p.first+(p.last!==p.first?'-'+p.last:''):'');
  }
  return 'HG '+code(type)+' '+item.key+suffix;
}
export async function card(ref,titles){
  const [,kind,key,book,c,v,last]=wire.exec(ref)||[];
  const type=unique([...supported],t=>code(t)===kind);
  const item=unique(await options(type),i=>i.key===key);
  const data={...item.data};
  let label=[titles[type],item.label].filter(Boolean).join(' · ');
  if(book){
    if(['article','learningArticle'].includes(type)){
      const {getArticle,getLearningArticle}=await import('./corpus.js?v=whole1');
      const {html}=type==='article'?await getArticle(data.id):await getLearningArticle(data.file);
      const template=document.createElement('template');
      template.innerHTML=html;
      const names=[...template.content.querySelectorAll('[id],a[name]')].map(e=>e.id||e.getAttribute('name')).filter(Boolean);
      data.anchor=unique([...new Set(names)],a=>code(a)===book);
      label+=' · '+data.anchor;
    }else if(type==='referenceResource'&&['N','H','G'].includes(book)&&v&&last&&c.length+v.length+last.length===9){
      data.entry=(book==='N'?'':book)+Number(c+v+last);
      label+=' · '+data.entry;
    }else{
      if(!context.includes(type)&&type!=='referenceResource'&&type!=='intertext')unavailable();
      const name=unique(await json('kjv/books'),n=>code('kjv/'+clean(n))===book);
      const passage=name+' '+Number(c)+(v?':'+Number(v)+(last?'–'+Number(last):''):'');
      await readPassage(passage);
      data[type==='intertext'?'from':'ref']=passage;
      label+=' · '+passage;
    }
  }else if(c!=='1'||v)unavailable();
  labels.set(ref,label);
  return {type,data,label};
}
export async function describe(ref,titles){
  if(isCard(ref))await card(ref,titles);
  else if(/^Library /.test(ref))await ancient(ref);
  return titleFor(ref);
}
export {options};
