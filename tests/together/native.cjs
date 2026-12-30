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
    page.setDefaultTimeout(10000);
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
  const host = await reader('?card=ancient-library&book=didache&chapter=1');
  await host.click('.bring-together');
  await wait(host,'title','Didache 1');
  await click(host,'start');
  await wait(host,'share','Share Didache 1');
  assert.equal(sequence,0);
  await click(host,'share');
  await wait(host,'shared','You shared Didache 1');
  const guest = await reader('?card=reader&ref=Acts%2021:23-26#together=' + room);
  await wait(guest,'start','Join study');
  await click(guest,'start');
  await click(guest,'follow');
  await wait(guest,'title','Didache 1');
  await click(guest,'close');
  await guest.click('.bring-together');
  await wait(guest,'share','Share Acts 21:23–26');
  await wait(guest,'follow','Rejoin Didache 1');
  assert.equal(sequence,1);
  await click(guest,'follow');
  await wait(guest,'title','Didache 1');
  await click(guest,'close');
  await guest.click('.bring-together');
  await wait(guest,'share','Share Acts 21:23–26');
  await guest.reload();
  await wait(guest,'share','Share Acts 21:23–26');
  await click(guest,'share');
  await wait(host,'shared','Acts 21:23–26');
  await click(host,'follow');
  await wait(host,'title','Acts 21:23–26');
  await host.reload();
  await wait(host,'shared','Following Acts 21:23–26');
  assert.equal(reference,'Acts 21:23–26');
  assert.equal(users.size,2);
  host.once('dialog', dialog => dialog.accept());
  await click(host,'end');
  await wait(guest,'start','Start a study');
  console.log({counts, requestBodyBytes:bytes});
}
(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try { await run(browser); } finally { await browser.close(); server.close(); }
})().catch(error => { console.error(error); process.exitCode=1; });
