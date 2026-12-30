// Run with Node and Playwright. Only the local preview receives network requests.
const assert = require('node:assert/strict');
const { chromium } = require(process.env.NEXTPHASE_PLAYWRIGHT || 'playwright');
const { createPreviewServer } = require('../../serve-preparedness.cjs');
const server = createPreviewServer();
const room = 'a'.repeat(32), users = new Set(), counts = {};
let reference, owner, sequence = 0, bytes = 0, ended = false;
async function run(browser) {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  async function reader(path) {
    const page = await browser.newPage({serviceWorkers:'block'});
    page.setDefaultTimeout(35000);
    await page.route('**/*', async route => {
      const req = route.request();
      if(req.url().startsWith(base+'app.js'))return route.fulfill({contentType:'text/javascript',body:require('fs').readFileSync('app.js','utf8')+'\nwindow.audit={views,panelNames};window.auditReady=()=>!!active?.content;'});
      if (req.url().startsWith(base)) return route.continue();
      if (!req.url().endsWith('/study') || req.method() !== 'POST') return route.abort();
      const {op, user, ref} = JSON.parse(req.postData());
      counts[op] = (counts[op] || 0) + 1;
      bytes += Buffer.byteLength(req.postData());
      if (op === 'join') users.add(user);
      if (op === 'share') { reference = ref; owner = user; sequence++; }
      if (op === 'end') ended = true;
      const json = ended && op !== 'end' ? {error:'Room full or ended'} :
        {room, joined:users.size === 2, online:true, host:user === [...users][0],
         reference, sequence, mine:owner === user};
      await route.fulfill({json, headers:{'access-control-allow-origin':'*'}});
    });
    await page.goto(base + path);
    return page;
  }
  const click = (p,id) => p.click('#room-' + id);
  const wait = (p,id,label) => p.locator('#room-' + id).filter({hasText:label}).waitFor();
  const p=await reader('');
  await p.waitForFunction(()=>window.auditReady?.());
  const result=await p.evaluate(async()=>{
    const {supported,options,cardAddress,card}=await import('./shared-locations.js');
    const rows=[];
    const {views,panelNames}=window.audit;
    for(const type of supported){
      const item=(await options(type)).at(-1);
      const key=await cardAddress(type,item.data,item.data.week);
      const {data}=await card(key,panelNames);
      const target=document.createElement('div');
      document.body.append(target);
      let frame={type,data};
      if(type==='games')data.scope='local-test';
      if(type==='alignment')data.ref='Exodus 1:7';
      try{
        await views[type](target,frame);
        rows.push([type,target.innerText.trim().slice(0,55)]);
      }catch(e){ rows.push([type,'ERROR '+e.message]); }
      finally{frame.onLeave?.();target.remove()}
    }
    return {rows,missing:Object.keys(views).filter(k=>!supported.has(k))};
  });
  console.log(result.missing,result.rows.filter(r=>/ERROR|not found|unavailable|could not|^$/.test(r[1])),result.rows.length);
  assert.deepEqual(result.rows.filter(([,text])=>text.startsWith('ERROR')||!text),[]);
  assert(result.rows.length>=68);
}
(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try { await run(browser); } finally { await browser.close(); server.close(); }
})().catch(error => { console.error(error); process.exitCode=1; });
