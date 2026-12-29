// Founder Flounder multiplayer server. Run: node server.js   (no installs needed)
const http = require('http'), fs = require('fs'), path = require('path');
const G = require('./game.js');
const PORT = process.env.PORT || 3000, SAVE = path.join(__dirname, 'save.json');
const MAX_PER_SERVER = 30, MAX_SAVED = 5000;
const players = new Map(); // secret token -> player
try { for (const [t, p] of JSON.parse(fs.readFileSync(SAVE, 'utf8'))) players.set(t, p); } catch {}
const conns = new Set();   // open live connections
let dirty = false;
setInterval(() => { if (dirty) { dirty = false; fs.writeFile(SAVE, JSON.stringify([...players]), () => {}); } }, 5000);

const send = (res, msg) => res.write(`data: ${JSON.stringify(msg)}\n\n`);
const inRoom = room => [...conns].filter(c => c.room === room);
const roster = room => [...new Set(inRoom(room).map(c => c.token))]
  .map(t => players.get(t)).map(p => ({ name: p.name, coins: p.coins })).sort((a, b) => b.coins - a.coins);
const broadcast = (room, msg) => inRoom(room).forEach(c => send(c.res, msg));
const sendMe = token => conns.forEach(c => c.token === token && send(c.res, { type: 'me', me: players.get(token) }));
setInterval(() => conns.forEach(c => c.res.write(': ping\n\n')), 20000);

function events(req, res, q) {
  const token = q.get('token') || '', room = q.get('server');
  if (!/^[a-f0-9]{32}$/.test(token) || !G.SERVERS.includes(room)) return res.writeHead(400).end();
  res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', 'X-Accel-Buffering': 'no' });
  const here = new Set(inRoom(room).map(c => c.token));
  if ((!here.has(token) && here.size >= MAX_PER_SERVER) || (!players.has(token) && players.size >= MAX_SAVED)) {
    send(res, { type: 'full' }); return res.end();
  }
  const p = players.get(token) || G.fresh();
  p.name = (q.get('name') || '').replace(/[^\p{L}\p{N} _-]/gu, '').trim().slice(0, 16) || 'Angler';
  players.set(token, p); dirty = true;
  const conn = { token, room, res };
  conns.add(conn);
  send(res, { type: 'me', me: p });
  broadcast(room, { type: 'players', players: roster(room) });
  req.on('close', () => { conns.delete(conn); broadcast(room, { type: 'players', players: roster(room) }); });
}

function action({ token, type, key }) {
  const p = players.get(token), conn = [...conns].find(c => c.token === token);
  if (!p || !conn) return { ok: false };
  if (type === 'buy') {
    if (!G.buy(p, key)) return { ok: false };
  } else if (type === 'cast') {
    if (p.busyUntil > Date.now()) return { ok: false };
    const ms = G.biteMs(p);
    p.busyUntil = Date.now() + ms;
    setTimeout(() => {               // the server rolls the fish, so players can't fake a catch
      const got = G.land(p, G.roll(p));
      dirty = true;
      conns.forEach(c => c.token === token && send(c.res, { type: 'catch', ...got }));
      sendMe(token);
      broadcast(conn.room, { type: 'players', players: roster(conn.room) });
      if (got.tier >= 3) broadcast(conn.room, { type: 'news', name: p.name, fish: got.fish, tier: got.tier });
    }, ms);
    return { ok: true, ms };
  } else return { ok: false };
  dirty = true; sendMe(token);
  broadcast(conn.room, { type: 'players', players: roster(conn.room) });
  return { ok: true };
}

const HEAD = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}[hidden]{display:none!important}</style>';
const json = (res, data) => res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify(data));
http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/') return res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    .end(HEAD + fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8'));
  if (url.pathname === '/fish.js') return res.writeHead(200, { 'Content-Type': 'text/javascript' })
    .end(fs.readFileSync(path.join(__dirname, 'fish.js')));
  if (url.pathname === '/game.js') return res.writeHead(200, { 'Content-Type': 'text/javascript' })
    .end(fs.readFileSync(path.join(__dirname, 'game.js')));
  if (url.pathname === '/api/info') return json(res, { multiplayer: true,
    servers: G.SERVERS.map(s => ({ name: s, online: new Set(inRoom(s).map(c => c.token)).size })) });
  if (url.pathname === '/events') return events(req, res, url.searchParams);
  if (url.pathname === '/action' && req.method === 'POST') {
    let body = '';
    req.on('data', d => { body += d; if (body.length > 500) req.destroy(); });
    req.on('end', () => { try { json(res, action(JSON.parse(body))); } catch { res.writeHead(400).end(); } });
    return;
  }
  res.writeHead(404).end('Not found');
}).listen(PORT, () => console.log(`Founder Flounder running at http://localhost:${PORT}`));
