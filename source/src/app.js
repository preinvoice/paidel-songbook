const KEY = 'paidel-songbook-v1';
const TEACHERS = [...new Set(LIBRARY.flatMap((s) => s.videos.map((v) => v.teacher)))];
const ALL_CHORDS = Object.keys(SHAPES);
const MAIN_CHORDS = ['Em', 'G', 'C', 'D', 'Am', 'A', 'E', 'F', 'Dm', 'Em7', 'Cadd9', 'Fmaj7', 'Bm'];
let store = { known: [], favs: [], edits: {}, added: [], hidden: [] };
let canSave = true;
function clean(o) {
  const arr = (a) => (Array.isArray(a) ? a : []);
  const str = (v, d) => (typeof v === 'string' ? v : d);
  const song = (p, full) => {
    const r = {};
    if (full || 'title' in p) r.title = str(p.title, '');
    if (full || 'artist' in p) r.artist = str(p.artist, '');
    if (full || 'note' in p) r.note = str(p.note, '');
    if (full || 'capo' in p) r.capo = Math.max(0, Math.min(12, parseInt(p.capo, 10) || 0));
    if (full || 'chords' in p) r.chords = arr(p.chords).filter((c) => SHAPES[c]);
    if (full || 'strum' in p) r.strum = /^([DU.]{6}|[DU.]{8})$/.test(p.strum) ? p.strum : 'D.D.D.D.';
    if (full || 'kind' in p) r.kind = ['chords', 'tab', 'video'].includes(p.kind) ? p.kind : 'chords';
    if (full || 'videos' in p) r.videos = arr(p.videos).filter((v) => v && /^[\w-]{5,40}$/.test(v.code)).map((v) => ({ teacher: str(v.teacher, 'Video'), code: v.code }));
    ['checked', 'strumSeen', 'xmas'].forEach((k) => { if (full || k in p) r[k] = !!p[k]; });
    return r;
  };
  const edits = {};
  Object.entries(o.edits && typeof o.edits === 'object' ? o.edits : {}).forEach(([k, p]) => { if (p && typeof p === 'object') edits[k] = song(p); });
  return {
    known: arr(o.known).filter((c) => SHAPES[c]), favs: arr(o.favs).filter((x) => typeof x === 'string'), hidden: arr(o.hidden).filter((x) => typeof x === 'string'),
    edits, added: arr(o.added).filter((s) => s && /^my-\d+$/.test(s.id)).map((s) => ({ id: s.id, color: COLORS[7], ...song(s, true) }))
  };
}
try { const raw = localStorage.getItem(KEY); if (raw) store = clean(JSON.parse(raw)); } catch (e) { canSave = false; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); canSave = true; } catch (e) { canSave = false; } }

const ui = { q: '', eq: '', only: false, kind: 'all', more: false, vid: {}, bpm: 60, on: false, step: 0, sound: true, eFilter: 'all', armed: false, msg: '' };
const app = document.getElementById('app');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').toLowerCase().trim();
const songs = () => store.added.concat(LIBRARY.map((s) => (store.edits[s.id] ? { ...s, ...store.edits[s.id] } : s))).filter((s) => !store.hidden.includes(s.id));
const find = (id) => songs().find((s) => s.id === id);
const fresh = (s) => s.chords.filter((c) => !store.known.includes(c));
const strums = (s) => s.kind !== 'video' && s.chords.length > 0;
const ready = (s) => strums(s) && !fresh(s).length;
const hits = (s, q) => norm(s.title + ' ' + s.artist).includes(norm(q)) || norm(s.artist + ' ' + s.title).includes(norm(q));
const route = () => { const [screen, id] = location.hash.replace(/^#\/?/, '').split('/'); return { screen: screen || 'songs', id: id && decodeURIComponent(id) }; };
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="h" d="M12 21C5 15.500 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7.500-10 13z"/></svg>';

function edit(id, patch) {
  const mine = store.added.find((s) => s.id === id);
  if (mine) Object.assign(mine, patch); else store.edits[id] = { ...store.edits[id], ...patch };
  save();
}
function diagram(name, dark) {
  const sh = SHAPES[name]; if (!sh) return '';
  const line = dark ? '#fff' : '#17212B', dot = dark ? '#F4D24A' : '#1F6FEB', txt = dark ? '#17212B' : '#fff';
  const fr = [...sh[0]].map((f) => (f === 'x' ? -1 : Number(f)));
  const base = Math.max(...fr) > 4 ? Math.min(...fr.filter((f) => f > 0)) : 1;
  const X = (i) => 25 + 20 * i, Y = (f) => 26 + 32 * (f - base + 0.5);
  let p = '', o = '';
  for (let i = 0; i < 6; i++) {
    p += `M${X(i)} 26V154`;
    if (fr[i] === 0) o += `<circle cx="${X(i)}" cy="13" r="5" fill="none" stroke="${line}" stroke-width="2"/>`;
    if (fr[i] < 0) o += `<path d="M${X(i) - 5} 8l10 10m0-10l-10 10" stroke="${line}" stroke-width="2"/>`;
  }
  for (let r = 1; r < 5; r++) p += `M25 ${26 + 32 * r}H125`;
  const bar = [...sh[1]].map((g, i) => (g === '1' ? i : -1)).filter((i) => i >= 0);
  if (bar.length > 1) o += `<path d="M${X(bar[0])} ${Y(fr[bar[0]])}H${X(bar[bar.length - 1])}" stroke="${dot}" stroke-width="20" stroke-linecap="round"/>`;
  for (let i = 0; i < 6; i++) if (fr[i] > 0) o += `<circle cx="${X(i)}" cy="${Y(fr[i])}" r="10" fill="${dot}"/><text x="${X(i)}" y="${Y(fr[i]) + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${txt}">${sh[1][i]}</text>`;
  if (base > 1) o += `<text x="2" y="47" font-size="14" font-weight="700" fill="${line}">${base}fr</text>`;
  return `<svg viewBox="0 0 140 158" role="img" aria-label="${esc(name)} chord shape"><path d="${p}" fill="none" stroke="${line}" stroke-width="2"/><path d="M24 26H126" stroke="${line}" stroke-width="${base > 1 ? 2 : 7}"/>${o}</svg>`;
}
const COUNT = { 8: ['1', '&', '2', '&', '3', '&', '4', '&'], 6: ['1', '2', '3', '4', '5', '6'] };
const WORD = { D: 'Down', U: 'Up', '.': 'Miss' };
function beats(strum, mode) {
  return [...strum].map((c, i) => {
    const path = c === 'D' ? 'M20 6V50M6 36L20 51L34 36' : c === 'U' ? 'M20 52V8M6 22L20 7L34 22' : 'M13 29H27';
    const col = c === 'D' ? '#1F6FEB' : c === 'U' ? '#C2560A' : '#8A97A2', n = COUNT[strum.length][i];
    const inner = `<svg viewBox="0 0 40 58" aria-hidden="true"><path d="${path}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>${mode === 'play' ? '' : `<span class="w">${WORD[c]}</span>`}<span class="n">${n}</span>`;
    return mode === 'edit' ? `<button type="button" class="beat" data-do="beat" data-v="${i}" aria-label="Count ${n}: ${WORD[c]}">${inner}</button>` : `<div class="beat">${inner}</div>`;
  }).join('');
}
const sizeOf = (c) => (c.length <= 2 ? '' : c.length <= 4 ? ' m' : ' l');
const status = (s) => {
  if (s.kind === 'tab' && !s.chords.length) return 'Riff';
  if (!strums(s)) return 'Watch and copy';
  const riff = s.kind === 'tab' ? 'Riff, ' : '';
  if (ready(s)) return riff ? 'Riff, chords ready' : 'Ready to play';
  const n = fresh(s).length; return riff + n + (store.known.length ? ' new' : '') + (n === 1 ? ' chord' : ' chords');
};
const heart = (s, cls) => { const on = store.favs.includes(s.id); return `<button type="button" class="${cls}" data-do="fav" data-v="${esc(s.id)}" aria-pressed="${on}" aria-label="${on ? 'Remove' : 'Add'} ${esc(s.title)} ${on ? 'from' : 'to'} favourites">${HEART}</button>`; };
const card = (s) => `<div class="cell"><button type="button" class="card" style="background:${s.color}" data-go="song/${esc(s.id)}"><span class="stat"><i class="led${ready(s) ? ' on' : ''}"></i>${status(s)}</span><span class="big">${esc(s.title || 'New song')}</span><span class="by">${esc(s.artist)}</span><span class="ch">${strums(s) ? esc(s.chords.join(' ')) : s.kind === 'tab' ? 'Follow the tab' : 'Chords in the video'}</span></button>${heart(s, 'heart')}</div>`;
const top = (title, on) => `<header class="top"><h1 class="big">${title}</h1><nav class="nav" aria-label="Screens">${[['Songs', 'songs'], ['Favourites', 'favs'], ['Settings', 'settings']].map(([n, k]) => `<button type="button" class="btn" data-go="${k}" aria-pressed="${on === k}">${n}</button>`).join('')}</nav></header>`;

function shown() {
  const list = songs().filter((s) => (!ui.q || hits(s, ui.q)) && (!ui.only || ready(s)) && (ui.kind === 'all' || (ui.kind === 'xmas' ? s.xmas : ui.kind === 'riff' ? s.kind === 'tab' : s.kind === 'chords')));
  const rank = (s) => (!store.known.length ? (s.xmas ? 1 : 0) + (s.kind === 'chords' ? 0 : 10) : strums(s) ? fresh(s).length : 50);
  return list.map((s) => [rank(s), s]).sort((a, b) => a[0] - b[0] || a[1].title.localeCompare(b[1].title)).map((x) => x[1]);
}
function gridHTML() {
  const l = shown();
  return l.length ? `<div class="grid">${l.map(card).join('')}</div>` : `<p class="empty">${ui.only && !store.known.length ? 'Tap the chords you know first, then this shows every song you can play.' : 'No songs match. Try another name, or tap more chords.'}</p>`;
}
function songsScreen() {
  const chips = ui.more ? ALL_CHORDS : ALL_CHORDS.filter((c) => MAIN_CHORDS.includes(c) || store.known.includes(c));
  return top('The Paidel Songbook', 'songs') +
    `<div class="find"><input class="field" id="q" type="search" autocomplete="off" autocorrect="off" aria-label="Search by song or artist" placeholder="Search by song or artist" value="${esc(ui.q)}"><button type="button" class="btn" data-do="only" aria-pressed="${ui.only}">Only songs I can play</button></div>` +
    `<div class="row"><b>Chords I know</b><span>${store.known.length ? 'Easiest songs come first' : 'Tap each one you can play'}</span></div><div class="chips">${chips.map((c) => `<button type="button" class="chip" data-do="known" data-v="${c}" aria-pressed="${store.known.includes(c)}">${c}</button>`).join('')}<button type="button" class="chip more" data-do="more" aria-expanded="${ui.more}">${ui.more ? 'Fewer chords' : 'More chords'}</button></div>` +
    `<div class="kinds">${[['all', 'All'], ['chords', 'Chord songs'], ['riff', 'Riffs'], ['xmas', 'Christmas']].map(([k, n]) => `<button type="button" class="btn" data-do="kind" data-v="${k}" aria-pressed="${ui.kind === k}">${n}</button>`).join('')}<span class="count" id="count" aria-live="polite">${shown().length} songs</span></div><main id="grid">${gridHTML()}</main>`;
}
function favsScreen() {
  const l = store.favs.map(find).filter(Boolean);
  return top('My favourites', 'favs') + `<main>${l.length ? `<div class="grid">${l.map(card).join('')}</div>` : '<p class="empty">Tap the heart on any song and it shows up here.</p>'}</main>`;
}
function songScreen(s) {
  const n = Math.min(ui.vid[s.id] || 0, Math.max(0, s.videos.length - 1)), v = s.videos[n];
  const names = s.videos.map((x, i) => { const same = s.videos.filter((y) => y.teacher === x.teacher); return x.teacher + (same.length > 1 ? ' ' + (same.indexOf(x) + 1) : ''); });
  const video = v
    ? `${s.videos.length > 1 ? `<div class="vtabs" role="group" aria-label="Pick a teacher">${names.map((t, i) => `<button type="button" class="btn" data-do="vid" data-v="${i}" aria-pressed="${i === n}">${esc(t)}</button>`).join('')}</div>` : ''}${PREVIEW ? '<div class="vid stub"><p class="big">The video plays here</p><p>This preview page can’t show Instagram videos. The real site will. For now, use the link below.</p></div>' : `<div class="vid"><iframe id="ig" src="https://www.instagram.com/reel/${esc(v.code)}/embed/" title="${esc(names[n])} teaches ${esc(s.title)}" allow="autoplay; encrypted-media; picture-in-picture; clipboard-write" allowfullscreen scrolling="no"></iframe></div>`}<a class="vlink" href="https://www.instagram.com/reel/${esc(v.code)}/" target="_blank" rel="noopener">${PREVIEW ? 'Watch it on Instagram' : 'Video not playing? Open it on Instagram'}</a>`
    : '<div class="panel"><p class="lead">No video yet. Add an Instagram link in Settings.</p></div>';
  let right = '';
  if (s.kind === 'tab') right = '<section class="panel"><h2>This one is a riff</h2><p class="lead">Follow the numbers in the video. Each number is the fret to press, and each line is a string.</p></section>';
  else if (!strums(s)) right = '<section class="panel"><h2>Watch and copy</h2><p class="lead">The chords pop up in the video. Pause it on each one and copy the shape.</p></section>';
  if (strums(s)) {
    const riff = s.kind === 'tab', first = n === 0;
    const hint = riff ? 'The video teaches the riff. These are the song’s usual chords, for strumming along.' + (s.capo ? ' The capo is for these chords, so the riff in the video may not need it.' : '') : first && s.checked ? '' : first ? 'If the video shows different chords, go with the video.' : `${v.teacher} may use different chords. If so, go with the video.`;
    right += `<section class="panel"><div class="phead"><h2>${riff ? 'Chords to strum along' : 'Chords'}</h2>${s.capo ? `<span class="capo">Capo on fret ${s.capo}</span>` : '<span>No capo</span>'}</div><div class="dias">${s.chords.map((c) => `<div class="dia"><div class="big">${esc(c)}</div>${diagram(c)}</div>`).join('')}</div>${hint ? `<p class="hint">${esc(hint)}</p>` : ''}</section>` +
      `<section class="panel"><h2>Strumming</h2><div class="beats">${beats(s.strum)}</div>${s.strumSeen && first && !riff ? '' : '<p class="hint">A good pattern to start with. Switch to the teacher’s when you’re ready.</p>'}</section>` +
      `<button type="button" class="go" style="background:${s.color}" data-go="play/${esc(s.id)}">Practise these chords</button>`;
  }
  if (s.note) right = `<section class="panel"><p class="lead">${esc(s.note)}</p></section>` + right;
  return `<header class="shead"><button type="button" class="btn" data-do="back">Back</button><div class="t"><h1 class="big">${esc(s.title)}</h1><p>${esc(s.artist)}</p></div>${heart(s, 'hbtn')}</header><main class="song"><div>${video}</div><div class="stack">${right}</div></main>`;
}
function stageHTML(s) {
  const len = s.strum.length, bar = Math.floor(ui.step / len), pos = ui.step % len;
  const now = s.chords[bar % s.chords.length], next = s.chords[(bar + 1) % s.chords.length];
  const per = len === 8 ? 2 : 3, left = len / per - Math.floor(pos / per);
  return `<div class="now"><div><small>Play now</small><div class="big${sizeOf(now)}">${esc(now)}</div></div>${diagram(now, true)}</div><div class="next"><div><small>Next</small><div class="big${sizeOf(next)}">${esc(next)}</div></div><div><small>Change in</small><div class="big">${left}</div></div></div>`;
}
function playScreen(s) {
  return `<main class="play" style="background:${s.color}"><header class="shead"><button type="button" class="btn" data-do="back">Back to song</button><div class="t"><h1 class="big">${esc(s.title)}</h1></div><button type="button" class="btn" data-do="sound" aria-pressed="${ui.sound}">Click ${ui.sound ? 'on' : 'off'}</button></header><div class="stage" id="stage">${stageHTML(s)}</div><div class="beats" id="beats">${beats(s.strum, 'play')}</div><div class="ctl"><button type="button" class="btn" data-do="tempo" data-v="-5">Slower</button><span class="big bpm" id="bpm" aria-label="Beats per minute">${ui.bpm}</span><button type="button" class="btn" data-do="tempo" data-v="5">Faster</button><button type="button" class="start" data-do="start" id="start">${ui.on ? 'Pause' : 'Start'}</button></div></main>`;
}
let timer, audio;
let last = location.hash || '#/songs';
function click(strong) {
  if (!ui.sound || !audio) return;
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
  o.frequency.value = strong ? 1320 : 880; g.gain.setValueAtTime(strong ? 0.28 : 0.14, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 0.07);
}
function paint(s) {
  const len = s.strum.length, pos = ui.step % len;
  if (pos % (len === 8 ? 2 : 3) === 0 || ui.painted !== s.id) { document.getElementById('stage').innerHTML = stageHTML(s); ui.painted = s.id; }
  [...document.getElementById('beats').children].forEach((b, i) => b.classList.toggle('on', ui.on && i === pos));
}
function run() {
  clearInterval(timer);
  if (!ui.on) return;
  const s = find(route().id), len = s.strum.length, per = len === 8 ? 2 : 3;
  const tick = () => { paint(s); if (ui.step % per === 0) click(ui.step % len === 0); };
  tick();
  timer = setInterval(() => { ui.step++; tick(); }, 60000 / ui.bpm / per);
}
function stop() { clearInterval(timer); ui.on = false; ui.step = 0; ui.painted = null; }

const needs = (s) => s.kind === 'video' || ((s.kind === 'chords' || s.chords.length > 0) && !s.checked);
const eList = () => songs().filter((s) => (!ui.eq || hits(s, ui.eq)) && (ui.eFilter === 'all' || needs(s))).sort((a, b) => /^my-\d+$/.test(b.id) - /^my-\d+$/.test(a.id) || a.title.localeCompare(b.title));
const eListHTML = (cur) => eList().map((s) => `<button type="button" class="item" data-go="settings/${esc(s.id)}" aria-current="${s.id === cur}"><b>${esc(s.title || 'New song')}</b><span>${esc(s.artist || 'Artist')}</span></button>`).join('') || '<p class="empty" style="padding:16px">Nothing here.</p>';
function editor(s) {
  const same = JSON.stringify(store.edits[s.id] || {}) === '{}', mine = /^my-\d+$/.test(s.id);
  const vids = s.videos.concat(!s.videos.length || ui.extra === s.id ? [{ teacher: '', code: '' }] : []);
  return `<section class="panel edit" aria-label="Edit ${esc(s.title)}"><div class="two"><label>Song<input class="field" data-f="title" value="${esc(s.title)}"></label><label>Artist<input class="field" data-f="artist" value="${esc(s.artist)}"></label><label>Capo fret<input class="field" data-f="capo" type="number" inputmode="numeric" min="0" max="12" value="${s.capo}"></label></div>` +
    `<div>${vids.map((v, i) => `<label style="margin-bottom:10px">Instagram link${vids.length > 1 ? ' ' + (i + 1) : ''}${v.teacher ? ' (' + esc(v.teacher) + ')' : ''}<input class="field" type="url" autocapitalize="off" data-link="${i}" value="${v.code ? 'https://www.instagram.com/reel/' + esc(v.code) + '/' : ''}" placeholder="Paste the link from Instagram’s Share button"><span class="err" id="err${i}" role="alert"></span></label>`).join('')}${s.videos.length && ui.extra !== s.id ? '<button type="button" class="btn" data-do="addvid">Add another video</button>' : ''}</div>` +
    `<div><div class="lab">What kind of lesson is it?</div><div class="acts" style="margin-top:8px">${[['chords', 'Chords'], ['tab', 'Riff or tab'], ['video', 'Chords only in the video']].map(([k, n]) => `<button type="button" class="btn" data-do="ekind" data-v="${k}" aria-pressed="${s.kind === k}">${n}</button>`).join('')}</div></div>` +
    (s.kind === 'video' ? '' : `<div><div class="lab">Chords, in the order they’re played</div><div class="chips">${ALL_CHORDS.map((c) => `<button type="button" class="chip" data-do="echord" data-v="${c}" aria-pressed="${s.chords.includes(c)}">${c}</button>`).join('')}</div><div class="order">${esc(s.chords.join(' '))}</div></div>` +
    `<div><div class="lab">Strumming: tap a box to switch between down, up and miss</div><div class="beats">${beats(s.strum, 'edit')}</div><div class="acts" style="margin-top:10px"><button type="button" class="btn" data-do="len" data-v="8" aria-pressed="${s.strum.length === 8}">Count of 4</button><button type="button" class="btn" data-do="len" data-v="6" aria-pressed="${s.strum.length === 6}">Count of 6</button></div></div>` +
    `<label class="check"><input type="checkbox" data-f="checked"${s.checked ? ' checked' : ''}>I’ve checked these chords against the video</label>`) +
    `<div class="acts"><button type="button" class="btn dark" data-go="song/${esc(s.id)}">See the song page</button>${mine || same ? '' : '<button type="button" class="btn" data-do="reset">Undo my changes</button>'}<button type="button" class="btn" data-do="remove">${ui.armed ? 'Tap again to remove it' : 'Remove song'}</button></div><p class="hint" style="margin:0">Changes save as you make them.</p></section>`;
}
function settingsScreen(id) {
  const phone = innerWidth < 760, s = id && find(id);
  if (phone && s) return `<header class="shead"><button type="button" class="btn" data-go="settings">All songs</button><div class="t"><h1 class="big">Edit song</h1></div></header><main>${editor(s)}</main>`;
  const cur = s || (!phone && (eList()[0] || songs()[0]));
  if (cur && !s) { history.replaceState(null, '', '#/settings/' + cur.id); last = location.hash; trail[trail.length - 1] = last; listFrom = last; }
  const left = `<div><input class="field" id="eq" type="search" autocomplete="off" aria-label="Find a song to edit" placeholder="Find a song to edit" value="${esc(ui.eq)}"><div class="acts" style="margin-top:10px"><button type="button" class="btn" style="flex:1;padding:0 8px" data-do="efilter" data-v="all" aria-pressed="${ui.eFilter === 'all'}">All</button><button type="button" class="btn" style="flex:2;padding:0 8px" data-do="efilter" data-v="needs" aria-pressed="${ui.eFilter === 'needs'}">Not checked (${songs().filter(needs).length})</button></div><div class="list" id="elist">${eListHTML(cur && cur.id)}</div><button type="button" class="add" data-do="new">Add a song</button></div>`;
  return top('Settings', 'settings') + `<main><div class="set">${left}${cur ? editor(cur) : ''}</div><section class="panel move"><h2>Move changes to another device</h2><p>Favourites, chords you know and song edits stay on this device. To copy them to the iPad or your phone, tap Copy here, then paste it into this box on the other one.</p>${canSave ? '' : '<p class="err">This browser isn’t saving changes. Turn off private browsing.</p>'}<textarea class="field" id="code" aria-label="Songbook code" placeholder="Paste a songbook code here" spellcheck="false" autocapitalize="off"></textarea><div class="acts" style="margin-top:12px"><button type="button" class="btn dark" data-do="copy">Copy my songbook</button><button type="button" class="btn" data-do="load">Use the pasted code</button>${store.hidden.length ? `<button type="button" class="btn" data-do="unhide">Bring back ${store.hidden.length} removed ${store.hidden.length === 1 ? 'song' : 'songs'}</button>` : ''}<span role="status" class="lab" id="msg">${esc(ui.msg)}</span></div></section></main>`;
}
const editing = () => { const r = route(); return (r.id && find(r.id)) || eList()[0] || songs()[0]; };
function fitVideo() { const f = document.getElementById('ig'); if (f) f.style.height = Math.round(f.clientWidth * 1.25 + 150) + 'px'; }
function draw(keep) {
  const r = route(), y = scrollY, listY = document.getElementById('elist') && document.getElementById('elist').scrollTop;
  let s = r.id && find(r.id), html;
  if (r.screen === 'song' && s) html = songScreen(s);
  else if (r.screen === 'play' && s && strums(s)) html = playScreen(s);
  else if (r.screen === 'favs') html = favsScreen();
  else if (r.screen === 'settings') html = settingsScreen(r.id);
  else html = songsScreen();
  app.innerHTML = html;
  document.body.className = r.screen === 'favs' ? 'favs' : '';
  document.title = (s && r.screen !== 'settings' ? s.title + ' | ' : '') + 'The Paidel Songbook';
  fitVideo();
  if (keep) scrollTo(0, y);
  if (listY && document.getElementById('elist')) document.getElementById('elist').scrollTop = listY;
}
function refocus(t) { const el = [...app.querySelectorAll(`[data-do="${t.dataset.do}"]`)].find((b) => b.dataset.v === t.dataset.v); if (el) el.focus({ preventScroll: true }); }
try { history.scrollRestoration = 'manual'; } catch (e) { /* not supported */ }
// Back buttons always go up one level: practice to its song, song to the list it was opened from
const scrolls = {}, here = () => location.hash || '#/songs', isList = (h) => !/^#\/(song|play)\//.test(h);
const trail = [here()];
let listFrom = isList(here()) ? here() : '#/songs', swapping = false;
function goBack() {
  const r = route(), to = r.screen === 'play' ? '#/song/' + encodeURIComponent(r.id) : listFrom;
  if (trail[trail.length - 2] === to) history.back(); else { swapping = true; location.replace(to); }
}
addEventListener('hashchange', () => {
  const h = here();
  scrolls[last] = scrollY; last = h;
  if (swapping) { swapping = false; trail[trail.length - 1] = h; } else if (trail[trail.length - 2] === h) trail.pop(); else trail.push(h);
  if (isList(h)) listFrom = h;
  stop(); ui.armed = false; ui.extra = null; ui.msg = ''; draw();
  scrollTo(0, ['songs', 'favs'].includes(route().screen) ? scrolls[h] || 0 : 0);
});
let w = innerWidth;
addEventListener('resize', () => { if (innerWidth === w) return; const cross = (w < 760) !== (innerWidth < 760); w = innerWidth; if (cross && route().screen === 'settings') draw(true); else fitVideo(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && ui.on) { ui.on = false; run(); const b = document.getElementById('start'); if (b) b.textContent = 'Start'; } });

app.addEventListener('click', async (e) => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.go) { location.hash = '#/' + t.dataset.go; return; }
  const v = t.dataset.v, act = t.dataset.do;
  if (!act) return;
  if (act !== 'remove') ui.armed = false;
  if (act === 'back') { goBack(); return; }
  if (act === 'fav') {
    store.favs = store.favs.includes(v) ? store.favs.filter((x) => x !== v) : [v, ...store.favs]; save();
    if (route().screen === 'favs') draw(true); else { const s = find(v), on = store.favs.includes(v); t.setAttribute('aria-pressed', on); t.setAttribute('aria-label', `${on ? 'Remove' : 'Add'} ${s.title} ${on ? 'from' : 'to'} favourites`); }
    return;
  }
  if (act === 'known') { store.known = store.known.includes(v) ? store.known.filter((x) => x !== v) : store.known.concat(v); save(); }
  if (act === 'only') ui.only = !ui.only;
  if (act === 'more') ui.more = !ui.more;
  if (act === 'kind') ui.kind = v;
  if (act === 'vid') ui.vid[route().id] = Number(v);
  if (act === 'sound') { ui.sound = !ui.sound; t.textContent = 'Click ' + (ui.sound ? 'on' : 'off'); t.setAttribute('aria-pressed', ui.sound); return; }
  if (act === 'tempo') { ui.bpm = Math.max(40, Math.min(160, ui.bpm + Number(v))); document.getElementById('bpm').textContent = ui.bpm; if (ui.on) { ui.step++; run(); } return; }
  if (act === 'start') {
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch (err) { audio = null; }
    ui.on = !ui.on; t.textContent = ui.on ? 'Pause' : 'Start'; run(); return;
  }
  if (act === 'efilter') ui.eFilter = v;
  const s = route().screen === 'settings' && editing();
  if (s && act === 'ekind') edit(s.id, { kind: v });
  if (s && act === 'echord') edit(s.id, { chords: s.chords.includes(v) ? s.chords.filter((c) => c !== v) : s.chords.concat(v) });
  if (s && act === 'beat') { const a = [...s.strum]; a[v] = { D: 'U', U: '.', '.': 'D' }[a[v]]; edit(s.id, { strum: a.join(''), strumSeen: true }); }
  if (s && act === 'len' && s.strum.length !== Number(v)) edit(s.id, { strum: v === '6' ? 'D.DUDU' : 'D.DU.UDU' });
  if (s && act === 'addvid') ui.extra = s.id;
  if (s && act === 'reset') { delete store.edits[s.id]; save(); }
  if (s && act === 'remove') {
    if (!ui.armed) { ui.armed = true; draw(true); refocus(t); return; }
    ui.armed = false; store.added = store.added.filter((x) => x.id !== s.id); if (!/^my-\d+$/.test(s.id)) store.hidden.push(s.id); store.favs = store.favs.filter((x) => x !== s.id); save(); location.hash = '#/settings'; return;
  }
  if (act === 'new') {
    const id = 'my-' + (Math.max(0, ...store.added.map((x) => Number(x.id.slice(3)))) + 1);
    store.added.unshift({ id, title: '', artist: '', note: '', chords: [], capo: 0, strum: 'D.DU.UDU', videos: [], kind: 'chords', checked: true, strumSeen: true, xmas: false, color: COLORS[7] }); save(); ui.eq = ''; ui.eFilter = 'all'; location.hash = '#/settings/' + id; return;
  }
  if (act === 'unhide') { store.hidden = []; save(); }
  if (act === 'copy') {
    const code = JSON.stringify(store), box = document.getElementById('code'), msg = document.getElementById('msg'); box.value = code;
    try { await navigator.clipboard.writeText(code); msg.textContent = 'Copied. Send it to the other device.'; } catch (err) { box.select(); msg.textContent = 'Select the text in the box and copy it.'; }
    return;
  }
  if (act === 'load') {
    const msg = document.getElementById('msg');
    try { const o = JSON.parse(document.getElementById('code').value); if (!o || typeof o !== 'object' || !('favs' in o)) throw 0; store = clean(o); save(); ui.msg = 'Done. This device now matches the other one.'; draw(true); ui.msg = ''; } catch (err) { msg.textContent = 'That isn’t a songbook code. Copy it again from the other device.'; }
    return;
  }
  draw(true); refocus(t);
});
app.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'q') { ui.q = t.value; document.getElementById('grid').innerHTML = gridHTML(); document.getElementById('count').textContent = shown().length + ' songs'; return; }
  if (t.id === 'eq') { ui.eq = t.value; document.getElementById('elist').innerHTML = eListHTML(route().id); return; }
  if (route().screen !== 'settings') return;
  const s = editing(); if (!s) return;
  if (t.dataset.f === 'checked') { edit(s.id, { checked: t.checked }); draw(true); const c = app.querySelector('[data-f=checked]'); if (c) c.focus({ preventScroll: true }); return; }
  if (t.dataset.f) { edit(s.id, { [t.dataset.f]: t.dataset.f === 'capo' ? Math.max(0, Math.min(12, parseInt(t.value, 10) || 0)) : t.value }); const b = app.querySelector('.item[aria-current=true]'); if (b && t.dataset.f !== 'capo') b.querySelector(t.dataset.f === 'title' ? 'b' : 'span').textContent = t.value; return; }
  if (t.dataset.link) {
    const i = Number(t.dataset.link), err = document.getElementById('err' + i), m = t.value.match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reels?|tv)\/([\w-]{5,40})/);
    const vids = s.videos.slice();
    if (!t.value.trim()) { vids.splice(i, 1); edit(s.id, { videos: vids }); err.textContent = ''; t.classList.remove('bad'); return; }
    if (!m) { err.textContent = 'That doesn’t look like an Instagram video link.'; t.classList.add('bad'); return; }
    err.textContent = ''; t.classList.remove('bad'); vids[i] = { teacher: (vids[i] && vids[i].code === m[1] && vids[i].teacher) || 'Video ' + (i + 1), code: m[1] }; edit(s.id, { videos: vids });
  }
});
app.addEventListener('change', (e) => { if (e.target.dataset.link && !e.target.classList.contains('bad')) { ui.extra = null; draw(true); } });
draw();
