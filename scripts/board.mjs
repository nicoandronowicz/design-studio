// Brand board: one claude.ai artifact per brand where people score pieces and leave feedback.
//
//   node scripts/board.mjs build <brand>            -> projects/<brand>/board/board.html (publish this)
//   node scripts/board.mjs seed  <brand>            -> projects/<brand>/board/seed.json  (docs to write with ArtifactData)
//   node scripts/board.mjs sync  <brand> <dump.json> -> scores.json reviews, board/feedback.md, studio/inbox.md
//
// The board's data lives in the artifact's db:
//   meta/board                     board settings (kit section order)
//   rounds/<roundId>               one per round: job, label, title, mode, date, open
//   pieces/<pieceId>               one per option: job, round, key, idea, status, order (shuffled), dropped (why, if broken), media {url, kind}, legacy scores
//   kit/<ruleId>                   brand kit items: tokens, brand rules, fabrication rules
//   fb/<uid>                       a person: label, role, owner
//   fb/<uid>/scores/<pieceId>      score 1-10 (halves allowed), good, bad, tags
//   fb/<uid>/kit/<ruleId>          verdict keep|change|unsure, note
//   fb/<uid>/notes/<id>            text, scope brand|studio|workflow
// Media and the board URL are recorded in projects/<brand>/board/board.json.
import fs from 'node:fs';
import path from 'node:path';
import { shuffled, isDropped } from './lib/order.mjs';

const [cmd, brand, dumpFile] = process.argv.slice(2);
if (!cmd || !brand) { console.error('usage: board.mjs build|seed|sync <brand> [dump.json]'); process.exit(1); }
const root = path.resolve('projects', brand);
const boardDir = path.join(root, 'board');
fs.mkdirSync(boardDir, { recursive: true });
const cfgFile = path.join(boardDir, 'board.json');
const cfg = fs.existsSync(cfgFile) ? JSON.parse(fs.readFileSync(cfgFile, 'utf8')) : { url: null, media: {}, finalists: {}, deprecated: [] };
const tokens = JSON.parse(fs.readFileSync(path.join(root, 'brand', 'tokens.json'), 'utf8'));
const brandName = tokens.brand || brand;

const slug = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const pieceId = (job, round, key) => slug(`${job}-${round}-${key}`).slice(0, 120);
const roundId = (job, round) => slug(`${job}-${round}`);

function rounds() {
  const out = [];
  const jobsDir = path.join(root, 'jobs');
  for (const job of fs.existsSync(jobsDir) ? fs.readdirSync(jobsDir).sort() : []) {
    const rd = path.join(jobsDir, job, 'rounds');
    if (!fs.existsSync(rd)) continue;
    for (const r of fs.readdirSync(rd).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)))) {
      const f = path.join(rd, r, 'scores.json');
      if (fs.existsSync(f)) out.push({ job, round: r, file: f, data: JSON.parse(fs.readFileSync(f, 'utf8')) });
    }
  }
  return out;
}

if (cmd === 'build') {
  const html = fs.readFileSync(path.resolve('templates/board/board.html'), 'utf8').replaceAll('__BRAND__', brandName);
  const out = path.join(boardDir, 'board.html');
  fs.writeFileSync(out, html);
  console.log(`wrote ${path.relative(process.cwd(), out)}${cfg.url ? `; publish to ${cfg.url}` : '; first publish: record the URL in board.json'}`);
}

if (cmd === 'seed') {
  const docs = [];
  const rs = rounds();
  rs.forEach(({ job, round, data }, i) => {
    const rid = roundId(job, round);
    const opts = Object.entries(data.options || {});
    docs.push({ path: `rounds/${rid}`, data: {
      job, label: round.toUpperCase(), ...(cfg.rounds?.[rid] || {}), title: cfg.rounds?.[rid]?.title || data.title || `${round.toUpperCase()}: ${[...new Set(opts.map(([, o]) => o.direction).filter(Boolean))].join(', ')}`,
      summary: cfg.rounds?.[rid]?.summary || data.summary || '', mode: data.mode || '', date: data.date || '', open: !!data.open, order: i } });
    const order = shuffled(job, round, opts.map(([key]) => key));
    opts.forEach(([key, o]) => {
      const id = pieceId(job, round, key);
      const m = cfg.media[id] || null;
      let status = o.status === 'picked' ? 'picked' : 'rejected';
      if (cfg.finalists[id]) status = 'finalist';
      if (cfg.deprecated.includes(id)) status = 'deprecated';
      const legacy = o.human?.score != null || o.human?.note ? [{ by: o.human.by || cfg.ownerLabel || 'Owner', score: o.human.score ?? null, note: o.human.note || '' }] : [];
      docs.push({ path: `pieces/${id}`, data: {
        job, round: rid, key, title: o.direction || key, idea: o.idea || '',
        status, date: data.date || '', order: order.indexOf(key), legacy,
        ...(isDropped(o) ? { dropped: o.dropped_because || 'Rota' } : {}),
        media: m ? { url: m.url, kind: m.kind } : { missing: 'Sin media: esta opción se hizo fuera del renderer' },
        ...(cfg.finalists[id] ? { file: cfg.finalists[id] } : {}) } });
    });
  });
  // Brand kit: palette, type, brand rules from tokens.json; fabrication rules from taste.md bullets.
  const sw = (group) => Object.entries(tokens.color?.[group] || {}).map(([name, hex]) => ({ name, hex }));
  let k = 0;
  const kit = (section, title, body, extra = {}) => docs.push({ path: `kit/${slug(section)}-${String(++k).padStart(3, '0')}`, data: { section, title, body, order: k, ...extra } });
  kit('Tokens', 'Colores primarios', 'Base de toda pieza.', { swatches: sw('primary'), source: 'brand/tokens.json' });
  kit('Tokens', 'Secundarios', '', { swatches: sw('secondary'), source: 'brand/tokens.json' });
  kit('Tokens', 'Terciarios y superficies', 'Solo fondos, nunca texto.', { swatches: [...sw('tertiary'), ...sw('surface')], source: 'brand/tokens.json' });
  if (tokens.font) kit('Tokens', 'Tipografía', Object.values(tokens.font).map(f => `${f.family}${f.use ? ` (${f.use})` : ''}`).join(' · '), { source: 'brand/tokens.json' });
  if (tokens.radius) kit('Tokens', 'Radio', tokens.radius.note || String(tokens.radius.default), { source: 'brand/tokens.json' });
  for (const r of tokens.rules || []) kit('Reglas de marca', r, '', { source: 'brand/tokens.json' });
  const taste = fs.existsSync(path.join(root, 'taste.md')) ? fs.readFileSync(path.join(root, 'taste.md'), 'utf8') : '';
  let sec = '';
  for (const line of taste.split('\n')) {
    const h = line.match(/^##\s+(.*)/); if (h) { sec = h[1].trim(); continue; }
    const b = line.match(/^-\s+(.*)/); if (!b || !sec || /blind spots/i.test(sec)) continue;
    const m = b[1].match(/^(.*?)(\s*\[[^\]]*\]\s*(\(weak\))?)?\s*$/);
    const SEC = { Likes: 'Gusta', Dislikes: 'No gusta' };
    kit('Reglas de fabricación', m[1].trim(), `${SEC[sec] || sec}${m[3] ? ' · respaldada por un solo job' : ''}`, { source: `taste.md${m[2] ? ' ' + m[2].trim().replace(/\(weak\)/, '').trim() : ''}` });
  }
  docs.push({ path: 'meta/board', data: { brand: brandName, kitSections: ['Tokens', 'Reglas de marca', 'Reglas de fabricación'], seededAt: new Date().toISOString().slice(0, 10) } });
  fs.writeFileSync(path.join(boardDir, 'seed.json'), JSON.stringify(docs, null, 1));
  const missing = docs.filter(d => d.path.startsWith('pieces/') && !d.data.media.url).map(d => d.path);
  console.log(`seed.json: ${docs.length} docs (${docs.filter(d => d.path.startsWith('pieces/')).length} pieces, ${missing.length} without media)`);
}

if (cmd === 'sync') {
  if (!dumpFile) { console.error('sync needs the dump file'); process.exit(1); }
  // dump: { people: { <uid>: { label, role, owner, scores: {pieceId: {...}}, kit: {ruleId: {...}}, notes: {id: {...}} } },
  //         pieces: { <pieceId>: {status} }, kit: { <ruleId>: {section, title} } }
  const dump = JSON.parse(fs.readFileSync(dumpFile, 'utf8'));
  const people = dump.people || {};
  const ownerId = Object.keys(people).find(u => people[u].owner);
  let changed = 0;
  for (const { job, round, file, data } of rounds()) {
    let dirty = false;
    for (const [key, o] of Object.entries(data.options || {})) {
      const id = pieceId(job, round, key);
      const reviews = [];
      for (const [u, p] of Object.entries(people)) {
        const s = p.scores?.[id]; if (!s || s.score == null) continue;
        reviews.push({ by: p.label, role: p.role, score: s.score, good: s.good || '', bad: s.bad || '', tags: s.tags || [], at: s.at ? new Date(s.at).toISOString().slice(0, 10) : '' });
      }
      if (reviews.length) {
        o.reviews = reviews;
        const own = ownerId && people[ownerId].scores?.[id];
        if (own?.score != null && o.human?.score != null && o.human.score !== own.score && !o.human.by) (o.human_history ||= []).push({ ...o.human, source: 'chat' });
        if (own?.score != null) o.human = { score: own.score, note: [own.good && `+ ${own.good}`, own.bad && `- ${own.bad}`].filter(Boolean).join(' ') || o.human?.note || '', by: people[ownerId].label };
        dirty = true;
      }
      const st = dump.pieces?.[id]?.status;
      if (st && st !== o.board_status && (st === 'finalist' || st === 'deprecated' || o.board_status)) { o.board_status = st; dirty = true; }
    }
    if (dirty) { fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n'); changed++; }
  }
  // Kit verdicts and notes.
  const kitTitles = dump.kit || {};
  const V = { keep: 'vale', change: 'cambiaría', unsure: 'dudas' };
  let md = `# Board feedback: ${brandName}\n\nWritten by \`scripts/board.mjs sync\` from the board artifact${cfg.url ? ` (${cfg.url})` : ''}. Claude distills it into taste.md and the brand kit; do not edit by hand.\n\n## Brand kit\n\n`;
  const kitRows = [];
  for (const p of Object.values(people)) for (const [id, v] of Object.entries(p.kit || {})) kitRows.push({ id, ...v, by: p.label, role: p.role });
  md += kitRows.length ? `| Item | Quién | Veredicto | Nota |\n|---|---|---|---|\n` + kitRows.map(r => `| ${(kitTitles[r.id]?.title || r.id).replace(/\|/g, '\\|')} | ${r.by} (${r.role}) | ${V[r.verdict] || r.verdict} | ${(r.note || '').replace(/\|/g, '\\|').replace(/\n/g, ' ')} |`).join('\n') + '\n\n' : 'Nada todavía.\n\n';
  const notes = [];
  for (const p of Object.values(people)) for (const n of Object.values(p.notes || {})) notes.push({ ...n, by: p.label, role: p.role });
  notes.sort((a, b) => (b.at || 0) - (a.at || 0));
  const line = n => `- ${n.at ? new Date(n.at).toISOString().slice(0, 10) : ''} ${n.by} (${n.role}): ${String(n.text).replace(/\n+/g, ' ')}`;
  md += `## Notas de marca\n\n${notes.filter(n => n.scope === 'brand').map(line).join('\n') || 'Nada todavía.'}\n`;
  fs.writeFileSync(path.join(boardDir, 'feedback.md'), md);
  const studio = notes.filter(n => n.scope !== 'brand');
  if (studio.length) {
    const inbox = path.resolve('studio/inbox.md');
    fs.mkdirSync(path.dirname(inbox), { recursive: true });
    const head = `# Studio inbox\n\nNotas del board de cada marca sobre el oficio (studio) o el proceso (workflow). Claude las destila en studio/taste.md o en el workflow y las borra de acá.\n`;
    const prev = fs.existsSync(inbox) ? fs.readFileSync(inbox, 'utf8') : head;
    const fresh = studio.map(n => `${line(n)} [${n.scope}, ${brand}]`).filter(l => !prev.includes(l));
    if (fresh.length) fs.writeFileSync(inbox, prev.trimEnd() + '\n' + fresh.join('\n') + '\n');
  }
  console.log(`sync: ${Object.keys(people).length} people, ${changed} rounds updated, ${kitRows.length} kit verdicts, ${notes.length} notes (${studio.length} studio/workflow). Next: node scripts/compile.mjs ${brand}`);
}
