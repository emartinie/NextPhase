// Read-only word study. This module deliberately receives no room client or send callback.
const files = new Map();
async function data(name) {
  if (!files.has(name)) files.set(name, fetch('./corpus/together-words/' + name + '.json')
    .then(response => {
      if (!response.ok) throw Error('Word data unavailable');
      return response.json();
    }).catch(error => { files.delete(name); throw error; }));
  return files.get(name);
}

export const tokens = text => text.split(/([א-ת\u05b0-\u05bd\u05bf-\u05c2\u05c7]+|[\u0370-\u03ff\u1f00-\u1fff]+)/u);
export function locations(groups, here) {
  return Object.entries(groups).flatMap(([book,refs]) =>
    refs.split(',').map(ref => book + ' ' + ref)).filter(ref => ref !== here);
}

function make(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

export function wordStudy(panel, hint, validate) {
  const sheet = document.createElement('dialog');
  sheet.id = 'word-study';
  sheet.setAttribute('aria-labelledby','word-title');
  sheet.innerHTML = '<header><strong>Private word study</strong><button type="button" class="quiet">Close</button></header><h2 id="word-title"></h2><div class="word-body"></div><small>Open Scriptures · STEPBible · Strong’s · <a href="./corpus/together-words/NOTICE.txt" target="_blank" rel="noopener">Sources and licenses</a></small>';
  document.body.append(sheet);
  const body = sheet.querySelector('.word-body');
  sheet.querySelector('button').onclick = () => sheet.close();
  let active = false, lines = [], serial = 0;
  sheet.onclose = () => { serial++; };
  function renderLine({node,source,key}) {
    node.textContent = source;
    if (!active) return;
    const pieces = tokens(source);
    data('week13').then(mapping => {
      if (!active || !node.isConnected) return;
      const codes = mapping[key];
      if (!codes || codes.length !== (pieces.length - 1) / 2) throw Error('Unmatched text');
      const fragment = document.createDocumentFragment();
      pieces.forEach((word,i) => {
        if (!(i % 2)) { fragment.append(word); return; }
        const code = codes[(i-1)/2];
        const button = make('button',word,'study-term');
        button.type = 'button';
        button.setAttribute('aria-haspopup','dialog');
        button.onclick = () => { if (active) inspect(code,word,key); };
        fragment.append(button);
      });
      node.replaceChildren(fragment);
    }).catch(() => { if (active) hint.textContent = 'Some word entries could not load. Reopen this reading to retry.'; });
  }
  function showHint() {
    hint.hidden = !active || !lines.length;
    hint.textContent = 'Tap an underlined word to study it privately.';
  }
  async function inspect(code,word,key) {
    const ticket = ++serial;
    sheet.querySelector('h2').textContent = word;
    body.replaceChildren(make('p',key + ' · Only you see this lookup.'));
    sheet.showModal();
    sheet.scrollTop = 0;
    if (code==='L'||code==='B') {
      body.append(make('h3','Hebrew preposition with pronoun'),
        make('p',code==='L'?'לְ · to or for':'בְּ · in, by or with'),
        make('p','This grammatical form has no separate Strong’s number in the source.'));
      return;
    }
    try {
      const [lemma,latin,definition,origin,refs] = (await data(code[0]+Math.floor(Number(code.slice(1))/1000)))[code];
      if (ticket!==serial || !sheet.open) return;
      body.append(make('h3','Strong’s ' + code),make('p',lemma+' · '+latin,'word-lemma'),
        make('p',definition.trim()),make('h3','Root or origin'),
        make('p',origin?.trim().replace(/;$/,'.') || 'Strong’s lists no derivation.'));
      const others = locations(refs,key);
      body.append(make('h3','Other verses · '+others.length),
        make('p',others.length?'Same Strong’s entry, including inflected forms. Tap a reference to read the KJV here.':'No other indexed verse for this entry.'));
      const list = make('div','','word-refs');
      const more = make('button','Show more','quiet');
      let offset = 0;
      function page() {
        for (const ref of others.slice(offset,offset+12)) {
          const item = make('details','');
          item.append(make('summary',ref));
          item.ontoggle = async () => {
            if (!item.open || item.childElementCount>1) return;
            const line = make('p','Loading…');
            item.append(line);
            try {
              const groups = await validate(ref);
              line.textContent = groups[0].chapters[0].verses[0].text;
            } catch { line.textContent = 'This verse is unavailable in this KJV edition.'; }
          };
          list.append(item);
        }
        offset+=12;more.hidden=offset>=others.length;
      }
      more.onclick = page;
      body.append(list,more);
      page();
    } catch {
      if(ticket===serial)body.append(make('p','Definition unavailable. Close and tap again to retry.'));
    }
  }
  return {
    reset() { lines=[];showHint(); },
    add(node,source,key) { const row={node,source,key};lines.push(row);renderLine(row);showHint(); },
    leader(value) {
      if (active===value) return;
      active=value;
      if (!active && sheet.open) sheet.close();
      lines.forEach(renderLine);
      showHint();
    }
  };
}
