// Week 13: parse the existing weekly text as data only, never as HTML.
export const portions = [
 ['Sunday','Exodus 1:1–17'],['Monday · 1','Exodus 1:18–22'],['Monday · 2','Exodus 2:1–10'],
 ['Tuesday','Exodus 2:11–25'],['Wednesday','Exodus 3:1–15'],
 ['Thursday · 1','Exodus 3:16–22'],['Thursday · 2','Exodus 4:1–17'],
 ['Friday','Exodus 4:18–31'],['Saturday · 1','Exodus 5:1–23'],['Saturday · 2','Exodus 6:1'],
 ['Prophets · 1','Judges 4:4–24'],['Prophets · 2','Judges 5:1–31'],['Letters','1 Peter 1:1–9']
];
const cached = new Map();
async function index(language) {
  const response = await fetch('./corpus/scripture/'+language+'/week13.json');
  if (!response.ok) throw Error('Language source unavailable');
  const {html} = await response.json();
  const lines = html.split('<pre>')[1].split(/Read full chapter|<\/pre>/)[0].trim().split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  const map = new Map();
  if (language==='greek') {
    // Textual variants split verses 6–9 over multiple lines. Exclude the apparatus.
    const starts=[1,2,3,4,5,6,8,11,14,16];
    if (lines.length!==16 || !lines[14].startsWith('κομιζόμενοι')) throw Error('Check Greek boundaries');
    for(let i=1;i<=9;i++) map.set('I Peter 1:'+i,lines.slice(starts[i-1],starts[i]).join(' '));
  } else {
    let n=0;
    for(const [book,c,start,end] of [['Exodus',1,1,22],['Exodus',2,1,25],['Exodus',3,1,22],
      ['Exodus',4,1,31],['Exodus',5,1,23],['Exodus',6,1,1],['Judges',4,4,24],['Judges',5,1,31]]) {
      for(let v=start;v<=end;v++) {
        const match=/^(\d+)\s+(.+)$/.exec(lines[n++]);
        if (!match || +match[1] !== (v===1?c:v)) throw Error('Check Hebrew boundaries');
        map.set(book+' '+c+':'+v,match[2].replace(/[\u0591-\u05af\u05bd]/g,'').replace(/׃\s+[פס]$/,'׃'));
      }
    }
    if (n!==lines.length) throw Error('Unexpected Hebrew text');
  }
  return map;
}
export function original(book) {
  const lang=book==='I Peter'?'greek':['Exodus','Judges'].includes(book)?'hebrew':null;
  if (!lang) return Promise.resolve(new Map());
  if (!cached.has(lang)) cached.set(lang,index(lang).catch(e=>{cached.delete(lang);throw e}));
  return cached.get(lang);
}

// Reading aids, not recorded pronunciations. Preserve the divine name as YHWH.
const letters={א:'ʾ',ב:'v',ג:'g',ד:'d',ה:'h',ו:'v',ז:'z',ח:'ḥ',ט:'ṭ',י:'y',כ:'kh',ך:'kh',ל:'l',מ:'m',ם:'m',נ:'n',ן:'n',ס:'s',ע:'ʿ',פ:'f',ף:'f',צ:'ts',ץ:'ts',ק:'q',ר:'r',ש:'sh',ת:'t'};
const points={'ְ':'ə','ֱ':'e','ֲ':'a','ֳ':'o','ִ':'i','ֵ':'e','ֶ':'e','ַ':'a','ָ':'a','ֹ':'o','ֺ':'o','ֻ':'u','ׇ':'o'};
function hebrew(word) {
  word=word.normalize('NFD').replace(/יְהוָֹ?ה$/,'YHWH').replace(/יְהֹוָה$/,'YHWH');
  const parts=word.match(/[א-ת][\u05b0-\u05c7]*|YHWH/g)||[];
  return parts.map((part,i)=>{
    if(part==='YHWH')return part;
    const c=part[0], prev=parts[i-1]||'', next=parts[i+1]||'';
    const dot=part.includes('ּ');
    let sound=(dot&&({ב:'b',כ:'k',ך:'k',פ:'p'})[c]) || letters[c];
    if(part.includes('ׂ'))sound='s';
    let vowel=points[part.match(/[\u05b0-\u05bb\u05c7]/)?.[0]]||'';
    if(c==='ו'&&dot&&!vowel&&!/[\u05b1-\u05bb]/.test(prev))return 'u';
    if(c==='ו'&&vowel==='o'&&!/[\u05b1-\u05bb]/.test(prev))return 'o';
    if(c==='י'&&!vowel&&!dot&&/[ִֵ]/.test(prev))return '';
    if(vowel==='ə'&&i&&(!next||(!prev.includes('ְ')&&!dot)))vowel='';
    if(!next&&vowel==='a'&&'חע'.includes(c))return 'a'+sound;
    if(dot&&i&&/[\u05b1-\u05bb]/.test(prev)&&!'אהחער'.includes(c))sound+=sound;
    return sound+vowel;
  }).join('');
}
const greek=Object.fromEntries([... 'αβγδεζηθικλμνξοπρσςτυφχψω'].map((c,i)=>[c,'a b g d e z ē th i k l m n x o p r s s t y ph ch ps ō'.split(' ')[i]]));
export function transliterate(text) {
  return text.replace(/׳[^׳]+׳\s*״([^״]+)״/g,'$1').replace(/[א-ת\u05b0-\u05bd\u05bf-\u05c2\u05c7]+/g,hebrew)
    .replace(/־/g,'-').replace(/׃/g,'.').replace(/[\u0370-\u03ff\u1f00-\u1fff]+/gu,word=>{
      const raw=word.toLowerCase().normalize('NFD');
      const plain=raw.replace(/\p{M}/gu,'');
      const rough=raw.includes('\u0314');
      const latin=[...plain].map((c,i)=>c==='γ'&&/[γκξχ]/.test(plain[i+1])?'n':greek[c]||c).join('').replaceAll('oy','ou').replaceAll('ay','au').replaceAll('ey','eu');
      return rough?(latin.startsWith('r')?'rh'+latin.slice(1):'h'+latin):latin;
    });
}
