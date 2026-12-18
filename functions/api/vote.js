
const CELEBRITIES = new Set([
  'Cristiano Ronaldo', 'Lionel Messi', 'Selena Gomez',
  'Taylor Swift', 'Virat Kohli', 'Kylie Jenner',
  'Ariana Grande', 'Dwayne Johnson', 'Justin Bieber',
  'Beyoncé', 'Neymar Jr.', 'Zendaya', 'Kim Kardashian',
  'Kylian Mbappé', 'Rihanna', 'Billie Eilish', 'LeBron James',
  'Shakira', 'Lisa', 'Jennie', 'Rosé', 'Jisoo', 'MrBeast',
  'Khaby Lame', 'David Beckham', 'Dua Lipa', 'Drake',
  'Snoop Dogg', 'Jennifer Lopez', 'Miley Cyrus',
  'Kendall Jenner', 'Cardi B', 'Alia Bhatt',
  'Priyanka Chopra Jonas', 'Shraddha Kapoor', 'Gal Gadot',
  'Chris Hemsworth', 'Tom Holland', 'Bad Bunny', 'Karol G',
  'Mohamed Salah', 'Lamine Yamal', 'Stephen Curry', 'IShowSpeed'
]);

function getVoterId(request) {
  const cookie = request.headers.get('Cookie') || '';
  const match = cookie.match(/(?:^|;\s*)ck_voter=([a-f0-9-]+)/i);
  return match ? match[1] : null;
}

function makeCookie(id) {
  return `ck_voter=${id}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=31536000`;
}

function reply(data, status = 200, cookie = null) {
  const headers = {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store'
  };

  if (cookie) headers['Set-Cookie'] = cookie;

  return new Response(JSON.stringify(data), { status, headers });
}

export async function onRequestGet({ request, env }) {
  try {
    let voterId = getVoterId(request);
    let cookie = null;

    if (!voterId) {
      voterId = crypto.randomUUID();
      cookie = makeCookie(voterId);
    }

    const result = await env.DB.prepare(
      'SELECT celebrity_id, COUNT(*) AS votes FROM votes GROUP BY celebrity_id'
    ).all();

    const cooldown = await env.DB.prepare(
      'SELECT last_vote_at FROM voter_cooldowns WHERE voter_id = ?'
    ).bind(voterId).first();

    let nextVoteAt = null;

    if (cooldown) {
      const lastVote = new Date(cooldown.last_vote_at.replace(' ', 'T') + 'Z');
      const nextVote = new Date(lastVote.getTime() + 24 * 60 * 60 * 1000);

      if (nextVote > new Date()) {
        nextVoteAt = nextVote.toISOString();
      }
    }

    return reply({
      votes: result.results || [],
      nextVoteAt,
      canVote: !nextVoteAt
    }, 200, cookie);
  } catch (error) {
    return reply({ error: 'Could not load voting data.' }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  try {
    const voterId = getVoterId(request);

    if (!voterId) {
      return reply({ error: 'Please refresh the page and try again.' }, 403);
    }

    const body = await request.json();
    const celebrity = body.celebrity;

    if (typeof celebrity !== 'string' || !CELEBRITIES.has(celebrity)) {
      return reply({ error: 'Invalid celebrity selection.' }, 400);
    }

    const cooldown = await env.DB.prepare(`
      INSERT INTO voter_cooldowns (voter_id, last_vote_at)
      VALUES (?, CURRENT_TIMESTAMP)
      ON CONFLICT(voter_id) DO UPDATE SET
        last_vote_at = CURRENT_TIMESTAMP
      WHERE datetime(voter_cooldowns.last_vote_at)
        <= datetime('now', '-24 hours')
    `).bind(voterId).run();

    if (cooldown.meta.changes !== 1) {
      return reply({
        error: 'You have already voted. Please wait 24 hours.'
      }, 429);
    }

    await env.DB.prepare(
      'INSERT INTO votes (celebrity_id, voter_id) VALUES (?, ?)'
    ).bind(celebrity, voterId).run();

    return reply({
      success: true,
      message: 'Your vote has been recorded.'
    });
  } catch (error) {
    return reply({ error: 'Vote could not be recorded. Please try again.' }, 500);
  }
}
