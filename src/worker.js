const now = () => Date.now();
const json = (d, status = 200, headers = {}) => Response.json(d, { status, headers });
const mail = (env, subject, text) => env.EMAIL.send({ from: env.MAIL_FROM, to: env.ADMIN_EMAIL, subject, text });
const FEE = { in: 70, sub: 90, out: 120 };
const q = (env, sql, ...v) => env.DB.prepare(sql).bind(...v);
const describe = o => `নাম: ${o.name}\nফোন: ${o.phone}\nঠিকানা: ${o.address}\nনোট: ${o.note || '-'}\nপণ্য: ${(o.items || []).map(i => i.id + ' x ' + i.bottles).join(', ')}\nমোট: ৳${o.total}`;

export default {
  async fetch(req, env) {
    const path = new URL(req.url).pathname;
    if (!path.startsWith('/api/')) return env.ASSETS.fetch(req);
    let b = {};
    if (req.method === 'POST') {
      try { b = JSON.parse((await req.text()).slice(0, 10000)); } catch { return json({}, 400); }
    }

    if (req.method === 'POST' && (path === '/api/order' || path === '/api/draft')) {
      const done = path === '/api/order';
      if (!/^01\d{9}$/.test(b.phone) || !Array.isArray(b.items) || !b.items.length ||
          !b.items.every(i => Number.isInteger(i.bottles) && i.bottles > 0) ||
          (done && (!b.name || !b.address))) return json({}, 400);
      b.total = b.items.reduce((s, i) => s + i.bottles * 350, 0) + (FEE[b.area] ?? 120);
      const sql = `INSERT INTO orders(id,data,status,updated) VALUES(?,?,?,?)
        ON CONFLICT(id) DO UPDATE SET data=excluded.data,status=excluded.status,updated=excluded.updated
        WHERE orders.status='Incomplete'`;
      const save = id => q(env, sql, id, JSON.stringify(b), done ? 'New' : 'Incomplete', now()).run();
      const r = await save(String(b.id || crypto.randomUUID()));
      if (done) {
        if (!r.meta.changes) await save(crypto.randomUUID());
        try { await mail(env, 'নতুন অর্ডার', describe(b)); } catch (e) { console.error(e); }
      }
      return json({ ok: true });
    }

    if (req.method === 'POST' && path === '/api/admin/code') {
      const old = await q(env, 'SELECT created FROM login WHERE id=1').first();
      if (old && now() - old.created < 60000) return json({ error: '১ মিনিট পরে চেষ্টা করুন' }, 429);
      const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, '0');
      await q(env, 'INSERT OR REPLACE INTO login VALUES(1,?,?,?,0)', code, now() + 120000, now()).run();
      await mail(env, 'Admin login code', `Code: ${code} (30 সেকেন্ড)`);
      return json({ ok: true });
    }

    if (req.method === 'POST' && path === '/api/admin/verify') {
      const row = await q(env, 'UPDATE login SET tries=tries+1 WHERE id=1 AND tries<5 AND expires>? RETURNING code', now()).first();
      if (!row || row.code !== b.code) return json({ error: 'ভুল বা মেয়াদ শেষ' }, 401);
      const token = crypto.randomUUID();
      await q(env, 'UPDATE login SET expires=0 WHERE id=1').run();
      await q(env, 'INSERT INTO sessions VALUES(?,?)', token, now() + 8 * 3600000).run();
      return json({ ok: true }, 200, { 'Set-Cookie': `admin=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800` });
    }
    if (path === '/api/sync') {
      if (!env.SYNC_KEY || req.headers.get('X-Sync-Key') !== env.SYNC_KEY) return json({}, 401);
      return json((await q(env, 'SELECT * FROM orders WHERE updated>? ORDER BY updated', now() - 30 * 86400000).all()).results);
    }
    const token = (req.headers.get('Cookie') || '').match(/(?:^|; )admin=([^;]+)/)?.[1] || '';
    if (!await q(env, 'SELECT 1 FROM sessions WHERE token=? AND expires>?', token, now()).first()) return json({}, 401);
    if (path === '/api/admin/orders') return json((await q(env, 'SELECT * FROM orders ORDER BY updated DESC LIMIT 200').all()).results);
    if (req.method === 'POST' && path === '/api/admin/status') {
      await q(env, 'UPDATE orders SET status=? WHERE id=?', b.status, b.id).run();
      return json({ ok: true });
    }
    return json({}, 404);
  },

  async scheduled(event, env) {
    const { results } = await q(env, "SELECT * FROM orders WHERE status='Incomplete' AND notified=0 AND updated<? LIMIT 10", now() - 1800000).all();
    for (const r of results) {
      await mail(env, 'অসম্পূর্ণ অর্ডার', describe(JSON.parse(r.data)));
      await q(env, 'UPDATE orders SET notified=1 WHERE id=?', r.id).run();
    }
  }
};