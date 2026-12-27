// Real application and reader on the Pages origin; synthetic services only.
const assert = require('node:assert/strict');
const { chromium } = require(process.env.NEXTPHASE_PLAYWRIGHT || 'playwright');
const { createPreviewServer, startPagesCheck, pagesMount } = require('../../serve-preparedness.cjs');
const fixture = require('./firebase-browser.cjs');

async function main() {
  const server = createPreviewServer({ mount: pagesMount });
  const local = await startPagesCheck(server);
  const origin = 'https://emartinie.github.io';
  const contexts = [], errors = [], configRequests = [];
  let browser;
  const surface = page => page.locator('.communication-surface');
  const field = page => surface(page).getByRole('textbox', { name: 'Message', exact: true });
  async function open(uid, { configStatus = 200, authError = null } = {}) {
    const context = await browser.newContext({ viewport: { width: 375, height: 481 } });
    contexts.push(context);
    await context.addInitScript(({ uid, names, authError }) => {
      window.__testAuthChoice = uid; window.__testNames = names; window.__testAuthError = authError;
    }, { uid, names: fixture.accounts, authError });
    const page = await context.newPage();
    page.setDefaultTimeout(25000);
    page.on('pageerror', error => errors.push(error.message));
    await page.exposeFunction('__testStore', async ({ op, ref, uid, data }) => {
      try { return await fixture.backend(op, ref, uid, data); }
      catch (error) { return { error: error.message, code: error.code }; }
    });
    await context.route('**/*', async route => {
      const address = new URL(route.request().url());
      if (address.origin === origin) {
        if (address.pathname === '/NextPhase/fellowship-web-config.json') {
          configRequests.push(address.href);
          return route.fulfill({ status: configStatus, contentType: 'application/json', body: JSON.stringify({
            projectId: 'homegroups-fellowship', authDomain: 'homegroups-fellowship.firebaseapp.com', apiKey: 'synthetic', appId: 'synthetic',
          }) });
        }
        assert.ok(!address.pathname.startsWith('/__/'), 'Pages cannot serve reserved Firebase Hosting endpoints');
        const response = await fetch(new URL(address.pathname + address.search, new URL(local).origin));
        return route.fulfill({ status: response.status, headers: Object.fromEntries(response.headers), body: Buffer.from(await response.arrayBuffer()) });
      }
      const auth = fixture.authSdk.replace('export async function signInWithPopup() {',
        "export async function signInWithPopup() { if(window.__testAuthError)throw Object.assign(new Error('Synthetic sign-in rejection'),{code:window.__testAuthError});");
      const source = { 'firebase-app.js': fixture.appSdk, 'firebase-auth.js': auth, 'firebase-firestore.js': fixture.storeSdk }[address.pathname.split('/').at(-1)];
      return address.hostname === 'www.gstatic.com' && source ? route.fulfill({ contentType: 'text/javascript', body: source }) : route.abort();
    });
    await page.goto(origin + '/NextPhase/?week=8'); // No preview query parameter.
    await page.locator('#study .today').waitFor();
    assert.equal(await page.locator('#study h1').innerText(), 'He Sent');
    await page.getByRole('button', { name: 'Open communications', exact: true }).click();
    assert.equal(await surface(page).getByText('Signed-in conversations are available in the HomeGroups Fellowship preview.', { exact: true }).count(), 0);
    return page;
  }
  async function signIn(page) {
    await surface(page).getByRole('button', { name: 'Sign in with Google', exact: true }).click();
    await surface(page).getByRole('button', { name: 'Family', exact: true }).waitFor();
    await surface(page).getByRole('button', { name: 'Family', exact: true }).click();
  }
  try {
    console.log('Pages check: starting browser.');
    browser = await chromium.launch({ executablePath: process.env.NEXTPHASE_CHROME || undefined,
      args: ['--disable-gpu', '--renderer-process-limit=2', '--disable-gpu-shader-disk-cache', '--disk-cache-size=1048576'] });
    const sender = await open('miriam'), recipient = await open('ruth');
    console.log('Pages check: two independent synthetic sessions opened.');
    await signIn(sender); await signIn(recipient);
    await field(sender).fill('Pages Family connection check');
    await surface(sender).getByRole('button', { name: 'Send reply', exact: true }).click();
    await surface(recipient).getByText('Pages Family connection check', { exact: true }).waitFor();
    assert.ok(fixture.posts.get('groups/household-pilot/studyThreads/household').some(post => post.data.body === 'Pages Family connection check'));

    async function share(a,b,ref,chapter,first,last){
      await surface(a).locator('.conversation-attachment > summary').click();
      await surface(a).getByLabel('Scripture reference (optional)',{exact:true}).fill(ref);
      await surface(a).getByRole('button',{name:'Send reply',exact:true}).click();
      const link=surface(b).getByRole('button',{name:ref,exact:true});
      await link.waitFor();
      console.log('Delivered',ref,'reader automatically opened?',await b.locator('#dialog .verse').first().isVisible());
      await link.click();
      await b.locator('#dialog .verse').first().waitFor();
      const actual = await b.locator('#dialog .verse').evaluateAll(xs => xs.map(x => x.dataset.reference));
      assert.deepEqual(actual, Array.from({ length: last - first + 1 }, (_, i) => chapter + ':' + (first + i)));
      console.log(actual);
      await b.locator('#close').click();
      await field(b).waitFor();
    }
    await share(sender,recipient,'Acts 21:23–26','Acts 21',23,26);
    await share(sender,recipient,'Numbers 6:13–21','Numbers 6',13,21);
    await share(recipient,sender,'James 1:19','James 1',19,19);
    assert.deepEqual(errors,[]);
    console.log('PASS');
  } finally {
    for (const context of contexts) await context.close().catch(() => {});
    await browser?.close();
    await new Promise(resolve => server.close(resolve));
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
