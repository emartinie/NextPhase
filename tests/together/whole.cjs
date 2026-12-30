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
  const host=await reader('?card=investigations');
  const guest=await reader('?card=commandments#together='+room);
  await host.click('#panel-body .bring-together');
  await wait(host,'title','Investigations');
  await click(host,'start');await click(host,'share');
  await click(guest,'start');await click(guest,'follow');
  await guest.waitForSelector('#study-room:not([open])',{state:'attached'});
  await guest.locator('#panel-title').filter({hasText:'Investigations'}).waitFor();
  console.log('Native follow passed');
  await guest.click('#panel-body .return-study');
  await click(guest,'follow');
  await guest.fill('#room-ref','Jubilees 1:7');await click(guest,'read');
  await wait(guest,'title','Jubilees 1:7');await wait(guest,'source',/./);
  assert.equal(await guest.locator('#room-verses p').count(),1);
  assert.equal(sequence,1);
  await click(guest,'share');assert.equal(reference,'Jubilees 1:7');
  await wait(host,'shared','Jubilees 1:7');await click(host,'follow');await wait(host,'title','Jubilees 1:7');
  await click(host,'follow');
  await host.fill('#room-ref','Exodus 1:7');await click(host,'read');await wait(host,'title','Exodus 1:7');
  await guest.fill('#room-ref','1 Enoch 1:7');await click(guest,'read');await wait(guest,'title','1 Enoch 1:7');
  await click(guest,'share');await wait(host,'follow','Rejoin 1 Enoch 1:7');
  await host.reload();
  await wait(host,'title','Exodus 1:7');await click(host,'follow');await wait(host,'title','1 Enoch 1:7');
  await host.click('#room-verses button');await host.locator('#panel-body .ancient-verses').waitFor();
  await host.click('#panel-body .bring-together');await wait(host,'title','1 Enoch 1:7');
  assert.equal(sequence,3);assert.equal(users.size,2);
  console.log('Native reader, reciprocal leadership, private exploration and reload passed');
  host.once('dialog', dialog => dialog.accept());
  await click(host,'end');
  await wait(guest,'start','Start a study');
  console.log({counts, requestBodyBytes:bytes});
}
(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try { await run(browser); } finally { await browser.close(); server.close(); }
})().catch(error => { console.error(error); process.exitCode=1; });
