export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const path = url.pathname.replace('/api', '');
  const method = request.method;

  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  if (method === 'OPTIONS') return new Response(null, { headers });

  try {
    // GET /groups
    if (path === '/groups' && method === 'GET') {
      const { results } = await env.DB.prepare(`
        SELECT g.id, g.name, g.description,
          COUNT(p.id) as payment_count,
          COALESCE(SUM(p.amount), 0) as total
        FROM groups g
        LEFT JOIN payments p ON p.group_id = g.id
        GROUP BY g.id
        ORDER BY g.created_at DESC
      `).all();
      return new Response(JSON.stringify(results), { headers });
    }

    // POST /groups
    if (path === '/groups' && method === 'POST') {
      const { name, description } = await request.json();
      const { results } = await env.DB.prepare(
        'INSERT INTO groups (name, description) VALUES (?, ?) RETURNING *'
      ).bind(name, description || '').all();
      return new Response(JSON.stringify(results[0]), { headers });
    }

    // GET /payments/:group_id
    const payMatch = path.match(/^\/payments\/(.+)$/);
    if (payMatch && method === 'GET') {
      const groupId = payMatch[1];
      const { results } = await env.DB.prepare(
        'SELECT * FROM payments WHERE group_id = ? ORDER BY created_at DESC'
      ).bind(groupId).all();
      return new Response(JSON.stringify(results), { headers });
    }

    // POST /payments
    if (path === '/payments' && method === 'POST') {
      const { group_id, email, amount, details } = await request.json();
      const { results } = await env.DB.prepare(
        'INSERT INTO payments (group_id, email, amount, details) VALUES (?, ?, ?, ?) RETURNING *'
      ).bind(group_id, email, amount, details || '').all();
      return new Response(JSON.stringify(results[0]), { headers });
    }

    // DELETE /payments/:id
    const delMatch = path.match(/^\/payments\/(\d+)$/);
    if (delMatch && method === 'DELETE') {
      await env.DB.prepare('DELETE FROM payments WHERE id = ?').bind(delMatch[1]).run();
      return new Response(JSON.stringify({ ok: true }), { headers });
    }

    return new Response(JSON.stringify({ error: 'Not found' }), { status: 404, headers });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500, headers });
  }
}
