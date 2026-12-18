
export async function onRequest({ request, env }) {
  const headers = {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store'
  };

  try {
    if (!env.DB) {
      throw new Error('D1 database binding DB is missing.');
    }

    await env.DB.prepare(`
      CREATE TABLE IF NOT EXISTS site_stats (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        total_visits INTEGER NOT NULL DEFAULT 0
      )
    `).run();

    await env.DB.prepare(`
      INSERT OR IGNORE INTO site_stats (id, total_visits)
      VALUES (1, 0)
    `).run();

    if (request.method === 'POST') {
      const cookie = request.headers.get('Cookie') || '';
      const alreadyCounted = cookie
        .split(';')
        .some(item => item.trim().startsWith('ck_visit='));

      if (!alreadyCounted) {
        await env.DB.prepare(`
          UPDATE site_stats
          SET total_visits = total_visits + 1
          WHERE id = 1
        `).run();
      }

      const result = await env.DB.prepare(`
        SELECT total_visits FROM site_stats WHERE id = 1
      `).first();

      return new Response(JSON.stringify({
        success: true,
        totalVisits: result.total_visits
      }), {
        headers: {
          ...headers,
          'Set-Cookie': 'ck_visit=1; Max-Age=1800; Path=/; Secure; HttpOnly; SameSite=Lax'
        }
      });
    }

    const result = await env.DB.prepare(`
      SELECT total_visits FROM site_stats WHERE id = 1
    `).first();

    return new Response(JSON.stringify({
      success: true,
      totalVisits: result.total_visits
    }), { headers });

  } catch (error) {
    return new Response(JSON.stringify({
      success: false,
      error: error.message
    }), {
      status: 500,
      headers
    });
  }
}
