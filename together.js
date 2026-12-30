import {ancient,books,card,isCard,titleFor,describe} from './shared-locations.js';
import { resolveCorpusReference } from './corpus.js?v=whole1';
import { normalizePassage as sharedReference } from './corpus-reference.js';
export { sharedReference };
const pilot = 'Didache 1';
import { wordStudy } from './together-word-study.js?v=invite29';
import { portions, transliterate } from './together-languages.js';
import { bookText } from './together-library.js';
import * as model from './together-model.js';
export function together(render,notify){
 const random=()=>crypto.randomUUID().replaceAll('-','');
 let room='',user='',latest=null,study=model.initialStudy(null),timer,epoch=0,serial=0;
 const push=()=>{
   try {
     const key='nextphase.together.v1';
     if (room && latest) sessionStorage.setItem(key,JSON.stringify({room,reference:study.reference,following:study.following}));
     else if (!room) sessionStorage.removeItem(key);
   } catch { /* Recovery is optional when storage is unavailable. */ }
   notify({room,latest,study});
 };
 async function api(op,ref,target=room,identity=user){
 const requestEpoch=epoch;
 const res=await fetch('https://homegroups-together-study.coralcornbread3.chatgpt.site/study',{credentials:'omit',referrerPolicy:'no-referrer',method:'POST',headers:{'content-type':'text/plain'},body:JSON.stringify({op,ref,user:identity,room:target}),signal:AbortSignal.timeout(12000)});
 if(!res.ok)throw Error('Connection interrupted. Try again.');
 const result=await res.json();
 if(result.error){if(requestEpoch===epoch && target===room && result.error.startsWith('Room full'))stop();throw Error(result.error);}
 return result;
 }
 async function show(ref){
 const token=++serial;
 await render(ref,()=>serial===token);
 }
 async function refresh(op='poll',ref){
 const version=epoch;
 const data=await api(op,ref);
 if(version!==epoch||latest&&data.sequence<latest.sequence)return;
 latest=data;
 const before=study;
 if(!data.mine && data.reference)study=model.receive(study,data);
 push();
 if(before!==study)await show(study.reference);
 }
 function stop(){
 clearInterval(timer);epoch++;serial++;latest=null;room='';study=model.independent(study);
 push();
 }
 return {
 // Keep polling the original room until the new seat is confirmed.
 async switchRoom(target){
   const identity=localStorage.getItem('hg-'+target)||random();
   localStorage.setItem('hg-'+target,identity);
   const next=await api('join',undefined,target,identity);
   epoch++;serial++;
   room=target;user=identity;latest=next;
   study=model.initialStudy(study.reference);
   push();
 },
 async start(invite,saved){
 if(saved){
   room=saved.room;
   user=localStorage.getItem('hg-'+room);
   if(!user){stop();throw Error('Reopen your invitation in the original browser.');}
   study=model.initialStudy(saved.reference);
 }else{
 user=random();
 if(!invite){invite=(await api('start')).room;localStorage.setItem('hg-'+invite,user)}
 room=invite;user=localStorage.getItem('hg-'+room)||user;
 localStorage.setItem('hg-'+room,user);
 }
 try{await refresh(saved?'poll':'join')}catch(e){
   if(room && saved){ room=''; latest=null; throw Error('Could not reconnect. Reload to retry.'); }
   stop();throw e
 }
 
 clearInterval(timer);timer=setInterval(()=>{if(!document.hidden)refresh().catch(e=>notify({error:e.message}))},4000);
 if(saved){
   if(saved.following && latest.reference && !latest.mine)study=model.follow(study,latest);
   push();
   await show(study.reference || latest.reference || 'James 1:19');
 }
 },
 async read(ref){study=model.explore(study,ref);push();await show(ref)},
 async share(ref){serial++;study=model.independent(study);await refresh('share',ref)},
 async follow(){await refresh();if(!latest?.reference)return;study=model.follow(study,latest);push();await show(study.reference)},
 explore(){serial++;study=model.independent(study);push()},
 async end(){await api('end');localStorage.removeItem('hg-'+room);stop()},
 leave:stop
 };
}


// Weekly readings may repeat the chapter at the end of a same-chapter range.
export function mountTogether({invitation,resume,current,read,validate,navigate,titles}) {
  const panel = document.createElement('dialog');
  panel.id = 'study-room';
  panel.setAttribute('aria-labelledby','room-heading');
  panel.innerHTML = `
    <header><h2 id="room-heading">Together</h2><button class="quiet" id="room-close">Close</button></header>
    <div id="room-offer" hidden>
      <p role="alert">Another study invitation arrived. Switching leaves this study open for your partner. Keep the original link to return.</p>
      <section>
        <button type="button" id="room-stay">Stay here</button>
        <button type="button" id="room-switch" class="quiet">Switch study</button>
      </section>
    </div>
    <p id="room-info"></p>
    <section>
      <button id="room-start"></button>
      <button id="room-copy" class="quiet">Copy invitation</button>
      <button id="room-send" class="quiet">Send link</button>
    </section>
    <label id="room-link-label" hidden>Private invitation link
      <input id="room-link" type="text" readonly autocomplete="off" spellcheck="false">
    </label>
    <p id="room-shared"></p>
    <section>
      <button id="room-follow"></button>
      <button id="room-share"></button>
      <button id="room-end" class="quiet">End study</button>
    </section>
    <p role="status" id="room-status"></p>
    <form id="room-form">
      <label for="room-ref">Find a passage · Bible or Ancient Library</label>
      <div><input id="room-ref" required maxlength="60" placeholder="Exodus 1:7 or Jubilees 1:7" autocomplete="off">
      <button type="submit" id="room-read" class="quiet">Read</button></div>
    </form>
    <small>Try Jubilees 1:7 or 1 Enoch 1:7. Use Bring to Together inside a HomeGroups resource to preview it here.</small>
    <button type="button" class="quiet" id="room-didache">Read Didache 1 · Extra-biblical</button>
    <details id="room-catalog">
      <summary>Browse Ancient Library</summary>
      <label>Work or volume <select id="room-work"></select></label>
      <label>Chapter or chapter:verse <input id="room-position" value="1" maxlength="11"></label>
      <button id="room-load" type="button" class="quiet">Read selection</button>
    </details>
    <div id="room-week">
      <label for="room-reading">Week 13 shortcuts · Shemot</label>
      <select id="room-reading" aria-label="Read privately from Week 13">
        <option value="">Choose a reading…</option>
      </select>
      <div id="room-options" hidden>
        <label><input type="checkbox" id="room-original" checked> <span id="room-language">Original</span></label>
        <label><input type="checkbox" id="room-latin" checked> Transliteration</label>
      </div>
      <small id="room-source"></small> <small id="room-aid" hidden>Transliteration is a generated reading aid.</small><p id="room-word-hint" hidden></p>
    </div>
    <article aria-labelledby="room-title">
      <h3 id="room-title"></h3>
      <div id="room-verses"></div>
    </article>
    <small>Read privately, then share when ready. Use a separate call for voice.</small>`;
  document.body.append(panel);
  const el = id => panel.querySelector('#room-' + id);
  const say = message => { el('status').textContent = message; };
  let state = {}, paused = false, busy = false, selected, displayed;
  const words = wordStudy(panel,el('word-hint'),validate);
  const picker = el('reading');
  for (const [label, ref] of portions) {
    const option = document.createElement('option');
    option.value = ref;
    option.textContent = label + ' · ' + ref;
    picker.append(option);
  }
  picker.onchange = () => {
    if (!picker.value || busy) return;
    el('ref').value = picker.value;
    picker.value = '';
    el('form').requestSubmit();
  };
  el('didache').onclick = () => {
    if (busy) return;
    el('ref').value = pilot;
    el('form').requestSubmit();
  };
  el('catalog').ontoggle=async()=>{
    if(!el('catalog').open || el('work').options.length)return;
    try{
      for(const b of await books())el('work').add(new Option(b.title,b.name));
    }catch{say('Library unavailable. Reopen to retry.');}
  };
  el('load').onclick=()=>{
    if(!el('work').value)return;
    el('ref').value=el('work').value+' '+el('position').value.trim();
    el('form').requestSubmit();
  };
  async function resource(ref) {
    if(isCard(ref)){
      const location=await card(ref,titles);
      return {location};
    }
    const book=await ancient(ref);
    if(!book)return validate(ref);
    return {book,location:book.route};
  }
  function openLocation(location){
    panel.close();
    navigate(location).catch(e=>{panel.showModal();say(e.message);});
  }
  let hasOriginal = false;
  let pending = resume && invitation !== resume.room ? invitation : null;
  if (resume) invitation = null;
  let leading = !invitation;
  function preferences() {
    el('options').hidden = !leading || !hasOriginal;
    el('aid').hidden = !leading || !hasOriginal || !el('latin').checked;
    if (!leading) {
      el('verses').className = 'hide-latin';
      return;
    }
    el('verses').className = (el('original').checked ? '' : 'hide-source ') +
      (el('latin').checked ? '' : 'hide-latin');
  }
  el('original').onchange = el('latin').onchange = preferences;
  let generation = 0;
  function display(ref, groups) {
    words.reset();
    const version = ++generation;
    const rows = [];
    hasOriginal = false;
    el('source').textContent = '';
    if(groups.location){
      const {book,location}=groups;
      const canonical=book?.ref||ref;
      const label=titleFor(canonical);
      const container=el('verses');
      container.replaceChildren();
      el('title').textContent=book ? label+' · Extra-biblical literature' : label;
      el('source').textContent=book?.attribution||'Only this public destination is shared. Personal data stays local.';
      const launch=document.createElement('button');
      launch.className='quiet';
      launch.textContent=book?'Open in Ancient Library':'Open in HomeGroups';
      launch.onclick=()=>openLocation(location);
      container.append(launch);
      for(const line of book?.lines||[]){
        const p=document.createElement('p'),number=document.createElement('sup');
        number.textContent=book.chapter+':'+line.number;
        p.append(number,line.text);container.append(p);
      }
      el('ref').value=book && !/^Library /.test(canonical)?label:'';
      displayed=selected=canonical;
      panel.scrollTop=0;draw();return;
    }
    const verses = document.createDocumentFragment();
    for (const group of groups) for (const chapter of group.chapters) {
      for (const verse of chapter.verses) {
        const line = document.createElement('p');
        const number = document.createElement('sup');
        number.textContent = chapter.chapter + ':' + verse.verse;
        line.append(number, verse.text);
        verses.append(line);
        rows.push({line, book:group.book, key:group.book+' '+chapter.chapter+':'+verse.verse});
      }
    }
    el('verses').replaceChildren(verses);
    preferences();
    Promise.all([...new Set(rows.map(row=>row.book))].map(bookText)).then(maps=>{
      if(version!==generation)return;
      const languages = new Set();
      let count = 0;
      for(const {line,book,key} of rows){
        const entry = maps.find(map=>map.has(key))?.get(key);
        if(!entry)continue;
        const [source,codes,lang] = entry;
        const greek = lang==='G';
        if (greek) languages.add('Greek');
        if (lang.includes('H')) languages.add('Hebrew');
        if (lang.includes('A')) languages.add('Aramaic');
        const script = document.createElement('span');
        script.className = 'original-text';
        script.dir = greek?'ltr':'rtl';
        script.lang = greek?'grc':lang==='A'?'arc':'he';
        words.add(script,source,key,codes);
        const latin = document.createElement('span');
        latin.className = 'latin-text';
        latin.dir = 'ltr';
        latin.textContent = transliterate(source);
        line.append(script,latin);
        count++;
      }
      hasOriginal = count > 0;
      preferences();
      el('language').textContent = [...languages].join(' / ');
      el('source').textContent = [
        count < rows.length ? 'Nehemiah 7:68 has no corresponding verse in this Hebrew edition.' : '',
        languages.has('Hebrew') || languages.has('Aramaic') ? 'WLC · Open Scriptures' : '',
        languages.has('Greek') ? 'STEPBible TAGNT · TR readings' : ''
      ].filter(Boolean).join(' ');
    }).catch(()=>{ if(version===generation) el('source').textContent='Original text could not load. English remains available.'; });
    el('title').textContent = ref + ' · KJV Scripture';
    el('ref').value = ref;
    displayed = selected = ref;
    panel.scrollTop = 0;
    draw();
  }
  const link = () => new URL('./',location.href).href + '?v=whole1#together=' + state.room;
  function draw() {
    const { room, latest, study } = state;
    // The host leads until the first share. After that, the latest sender leads.
    leading = room ? !!(latest.reference ? latest.mine : latest.host) : !invitation;
    for(const control of document.querySelectorAll('.return-study')){
      control.hidden=!room;
      control.textContent=study?.following?'Following · Together':'Together';
    }
    words.leader(leading);
    preferences();
    el('start').hidden = !!room;
    el('start').textContent = invitation ? 'Join study' : 'Start a study';
    el('info').textContent = !room ? (invitation ? 'Join this two-person study in this browser?' :
      'Invite one reader for up to two hours. The first browser to join takes the second seat.') :
      !latest.joined ? 'Waiting for your partner. Send the invitation privately.' :
      latest.online ? 'Both readers connected' : 'Your partner is away';
    el('copy').hidden = !room || latest.joined;
    el('send').hidden = el('copy').hidden || !navigator.share;
    el('offer').hidden = !pending;
    el('link-label').hidden = el('copy').hidden;
    const url = el('copy').hidden ? '' : link();
    if (el('link').value !== url) el('link').value = url;
    el('end').hidden = !room;
    el('shared').textContent = !room ? '' : !latest.reference ? 'No passage shared yet.' :
      (latest.mine ? 'You shared ' : study.following ? 'Following ' : 'Shared passage · ') + titleFor(latest.reference) + (latest.reference === pilot ? ' · Extra-biblical' : '');
    el('follow').hidden = !room || !latest.reference || latest.mine;
    el('follow').textContent = study?.following ? 'Explore' : paused && latest?.reference ? 'Rejoin ' + titleFor(latest.reference) : 'Follow';
    el('share').hidden = !room || !selected;
    el('load').disabled = el('didache').disabled = el('read').disabled = picker.disabled = busy;
    el('share').textContent = selected ? 'Share ' + titleFor(selected) : '';
    for (const b of panel.querySelectorAll('section button')) b.disabled = busy;
    for (const b of document.querySelectorAll('#together-home,.together-reader'))
      b.textContent = study?.following ? 'Following' : 'Together';
  }
  const session = together(async (ref,valid) => {
    const groups = await resource(ref);
    if (!valid()) return;
    display(ref, groups);
    say(state.study?.following ? 'Following shared passages.' : 'Reading privately.');
    if(groups.location && !groups.book && state.study?.following)openLocation(groups.location);
    else if (!panel.open && state.study?.following) {
      if (groups.book) panel.showModal();
      else await read(ref);
    }
  }, s => {
    if (s.error) { say(s.error); return; }
    const incoming=s.latest?.reference;
    if(incoming && incoming!==state.latest?.reference){
      describe(incoming,titles).then(()=>{if(state.latest?.reference===incoming)draw();}).catch(()=>{});
    }
    state = s;
    draw();
  });
  function action(id, handler) {
    el(id).onclick = async () => {
      if (busy) return;
      busy = true; say(''); draw();
      try { await handler(); }
      catch (e) { if (e.name !== 'AbortError') say(e.message || 'Please try again.'); }
      finally { busy = false; draw(); }
    };
  }
  el('close').onclick = () => panel.close();
  el('form').onsubmit = async event => {
    event.preventDefault();
    if (busy) return;
    const ref = sharedReference(el('ref').value);
    busy = true; draw();
    try {
      const choice=await resource(ref);
      paused = !!state.latest?.reference;
      await session.read(choice.book?.ref||ref);
      el('ref').blur();
    } catch (error) { say(error.message); }
    finally { busy = false; draw(); }
  };
  action('start', async () => {
    const key = invitation;
    await session.start(key);
    invitation = null;
    say(key ? 'Joined. Choose Follow to open the shared passage.' : 'Study started. Copy the invitation for your partner.');
  });
  el('link').onclick = () => el('link').select();
  el('link').onfocus = () => el('link').select();
  action('stay', async () => { pending=null; say('Invitation dismissed.'); });
  action('switch', async () => {
    const target=pending;
    if (!target) return;
    if (state.room) await session.switchRoom(target);
    else await session.start(target);
    if (pending===target) pending=null;
    invitation=null; paused=false;
    say('Joined. Choose Follow to open the shared reading.');
  });
  action('copy', async () => {
    try { await navigator.clipboard.writeText(link()); say('Invitation copied.'); }
    catch { el('link').focus(); el('link').select(); say('Copy the selected link.'); }
  });
  action('send', () => navigator.share({title:'HomeGroups Together',url:link()}));
  action('share', async () => {
    const ref = selected;
    if (!ref || ref.length > 60 || !/^([1-3] |I{1,3} )?[a-zA-Z ]{2,30} [0-9]{1,3}(:[0-9]{1,3}([–-][0-9]{1,3})?)?$/.test(ref)) {
      say('Open one chapter or select verses from a single chapter to share.');
      return;
    }
    const groups = await resource(ref);
    await session.share(ref);
    display(ref, groups);
    paused = false;
    say('Shared ' + titleFor(ref) + '.');
  });
  function explore() {
    if (!state.study?.following) return;
    paused = true; session.explore();
  }
  action('follow', async () => {
    if (state.study.following) { explore(); say('Read privately, then choose Rejoin to catch up.'); }
    else { await session.follow(); paused = false; }
  });
  action('end', async () => {
    if (!confirm('End this study for both readers?')) return;
    await session.end(); paused = false; say('Study ended.');
  });
  function offer(key) {
    if (key === state.room) {
      pending=null; say('You are already in this study.');
    } else if (state.room || busy) {
      pending=key;
    } else {
      pending=null; invitation=key; say('');
    }
    draw();
    panel.scrollTop=0;
  }
  async function preview(prepare) {
    if (!panel.open) panel.showModal();
    if (busy || pending) {
      say('Finish the current action, then try again.');
      return;
    }
    busy = true;
    selected = null;
    explore();
    draw();
    try {
      const position=await prepare();
      const reference=position.location || (await resolveCorpusReference(position)).reference;
      paused = !!state.latest?.reference && !state.latest.mine;
      await session.read(reference);
      say(state.room ? 'Reading privately. Choose Share when ready.' : 'Reading privately. Start or join a study to share.');
    } catch (error) { say(error.message); }
    finally { busy = false; draw(); }
  }
  return { active:()=>!!state.room, explore, offer, preview, open() {
    const ref = sharedReference(current());
    if (!panel.open) panel.showModal();
    draw();
    if (resume) {
      const saved=resume;
      resume=null;
      busy=true; draw(); say('Reconnecting…');
      session.start(saved.room,saved).then(()=>{
        paused=!!state.latest?.reference && !state.study.following && !state.latest.mine;
        say(state.study.following?'Reconnected and following.':'Reconnected. Reading privately.');
      }).catch(e=>say(e.message)).finally(()=>{busy=false;draw();});
      return;
    }
    if (!displayed || (ref && !state.study?.following && document.querySelector('#dialog[open] .verse') && ref !== displayed)) {
      const initial = ref || 'James 1:19';
      session.read(initial).catch(error => say(error.message));
    }
  }};
}
