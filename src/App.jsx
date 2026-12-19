
const CELEBRITIES = [
  'Cristiano Ronaldo', 'Lionel Messi', 'Selena Gomez', 'Taylor Swift',
  'Virat Kohli', 'Kylie Jenner', 'Ariana Grande', 'Dwayne Johnson',
  'Justin Bieber', 'Beyoncé', 'Neymar Jr.', 'Zendaya',
  'Kim Kardashian', 'Kylian Mbappé', 'Rihanna', 'Billie Eilish',
  'LeBron James', 'Shakira', 'Lisa', 'Jennie', 'Rosé', 'Jisoo',
  'MrBeast', 'Khaby Lame', 'David Beckham', 'Dua Lipa', 'Drake',
  'Snoop Dogg', 'Jennifer Lopez', 'Miley Cyrus', 'Kendall Jenner',
  'Cardi B', 'Alia Bhatt', 'Priyanka Chopra Jonas', 'Shraddha Kapoor',
  'Gal Gadot', 'Chris Hemsworth', 'Tom Holland', 'Bad Bunny',
  'Karol G', 'Mohamed Salah', 'Lamine Yamal', 'Stephen Curry',
  'IShowSpeed'
];

const ROUND_HOURS = 12;
const MAX_MESSAGE_LENGTH = 240;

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

function sqlDate(date) {
  return date.toISOString().slice(0, 19).replace('T', ' ');
}

async function ensureActivityTable(DB) {
  await DB.prepare(`
    CREATE TABLE IF NOT EXISTS vote_activity (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      championship_id INTEGER NOT NULL,
      round_id INTEGER NOT NULL,
      celebrity_id TEXT NOT NULL,
      country_code TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  await DB.prepare(`
    CREATE INDEX IF NOT EXISTS idx_vote_activity_championship
    ON vote_activity(championship_id, created_at)
  `).run();
}

async function ensureMessagesTable(DB) {
  await DB.prepare(`
    CREATE TABLE IF NOT EXISTS vote_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      championship_id INTEGER NOT NULL,
      round_id INTEGER NOT NULL,
      celebrity_id TEXT NOT NULL,
      country_code TEXT,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  await DB.prepare(`
    CREATE INDEX IF NOT EXISTS idx_vote_messages_championship
    ON vote_messages(championship_id, created_at)
  `).run();
}

function getCountryCode(request) {
  const code = (
    request.cf?.country ||
    request.headers.get('CF-IPCountry') ||
    ''
  ).toUpperCase();

  if (!/^[A-Z]{2}$/.test(code) || code === 'XX') {
    return null;
  }

  return code;
}

async function getActivityStats(DB, championshipId) {
  const live = await DB.prepare(`
    SELECT
      a.id,
      a.celebrity_id,
      c.name AS celebrity_name,
      a.country_code,
      a.created_at,
      r.round_number
    FROM vote_activity a
    LEFT JOIN celebrities c ON c.id = a.celebrity_id
    LEFT JOIN rounds r ON r.id = a.round_id
    WHERE a.championship_id = ?
    ORDER BY a.id DESC
    LIMIT 30
  `).bind(championshipId).all();

  const countries = await DB.prepare(`
    SELECT
      country_code,
      COUNT(*) AS votes
    FROM vote_activity
    WHERE championship_id = ?
      AND country_code IS NOT NULL
    GROUP BY country_code
    ORDER BY votes DESC, country_code ASC
    LIMIT 5
  `).bind(championshipId).all();

  const graveyard = await DB.prepare(`
    SELECT
      e.celebrity_id,
      c.name AS celebrity_name,
      e.vote_count,
      e.eliminated_at,
      r.round_number
    FROM eliminations e
    LEFT JOIN celebrities c ON c.id = e.celebrity_id
    LEFT JOIN rounds r ON r.id = e.round_id
    WHERE e.championship_id = ?
    ORDER BY e.eliminated_at DESC
  `).bind(championshipId).all();

  const messages = await DB.prepare(`
    SELECT
      m.id,
      m.celebrity_id,
      c.name AS celebrity_name,
      m.country_code,
      m.message,
      m.created_at,
      r.round_number
    FROM vote_messages m
    LEFT JOIN celebrities c ON c.id = m.celebrity_id
    LEFT JOIN rounds r ON r.id = m.round_id
    WHERE m.championship_id = ?
    ORDER BY m.id DESC
    LIMIT 10
  `).bind(championshipId).all();

  return {
    liveVotes: live.results || [],
    topCountries: countries.results || [],
    graveyard: graveyard.results || [],
    voteMessages: messages.results || []
  };
}

async function seedCelebrities(DB) {
  await DB.batch(
    CELEBRITIES.map(name =>
      DB.prepare(`
        INSERT OR IGNORE INTO celebrities
        (id, name, eliminated, vote_count)
        VALUES (?, ?, 0, 0)
      `).bind(name, name)
    )
  );
}

async function createRound(DB, championshipId) {
  const previous = await DB.prepare(`
    SELECT COALESCE(MAX(round_number), 0) AS last_round
    FROM rounds
    WHERE championship_id = ?
  `).bind(championshipId).first();

  const now = new Date();
  const ends = new Date(now.getTime() + ROUND_HOURS * 60 * 60 * 1000);

  await DB.prepare(`
    INSERT OR IGNORE INTO rounds
    (championship_id, round_number, starts_at, ends_at, status)
    VALUES (?, ?, ?, ?, 'active')
  `).bind(
    championshipId,
    (previous?.last_round || 0) + 1,
    sqlDate(now),
    sqlDate(ends)
  ).run();
}

async function finishExpiredRound(DB, championship, round) {
  const endTime = new Date(round.ends_at.replace(' ', 'T') + 'Z');

  if (endTime > new Date()) return;

  const result = await DB.prepare(`
    SELECT celebrity_id, COUNT(*) AS votes
    FROM round_votes
    WHERE round_id = ?
    GROUP BY celebrity_id
    ORDER BY votes DESC
  `).bind(round.id).all();

  const totals = result.results || [];

  const highest = totals.length
    ? Math.max(...totals.map(item => Number(item.votes)))
    : 0;

  const tied = highest > 0
    ? totals.filter(item => Number(item.votes) === highest)
    : [];

  const statements = [
    DB.prepare(`
      UPDATE rounds
      SET status = 'completed'
      WHERE id = ? AND status = 'active'
    `).bind(round.id)
  ];

  for (const item of tied) {
    statements.push(
      DB.prepare(`
        INSERT OR IGNORE INTO eliminations
        (championship_id, round_id, celebrity_id, vote_count)
        VALUES (?, ?, ?, ?)
      `).bind(
        championship.id,
        round.id,
        item.celebrity_id,
        Number(item.votes)
      )
    );

    statements.push(
      DB.prepare(`
        UPDATE celebrities
        SET eliminated = 1
        WHERE id = ?
      `).bind(item.celebrity_id)
    );
  }

  await DB.batch(statements);

  const remaining = await DB.prepare(`
    SELECT name
    FROM celebrities
    WHERE eliminated = 0
    ORDER BY name
  `).all();

  const contestants = remaining.results || [];

  if (contestants.length <= 1) {
    await DB.prepare(`
      UPDATE championships
      SET status = 'completed',
          completed_at = CURRENT_TIMESTAMP,
          champion = ?
      WHERE id = ? AND status = 'active'
    `).bind(
      contestants.length === 1 ? contestants[0].name : null,
      championship.id
    ).run();
  } else {
    await createRound(DB, championship.id);
  }
}

async function getCurrentChampionship(DB) {
  await seedCelebrities(DB);

  let championship = await DB.prepare(`
    SELECT *
    FROM championships
    WHERE status = 'active'
    ORDER BY id DESC
    LIMIT 1
  `).first();

  if (!championship) {
    await DB.prepare(`
      INSERT INTO championships (status)
      VALUES ('active')
    `).run();

    championship = await DB.prepare(`
      SELECT *
      FROM championships
      WHERE status = 'active'
      ORDER BY id DESC
      LIMIT 1
    `).first();
  }

  if (!championship) {
    throw new Error('Could not create championship.');
  }

  let round = await DB.prepare(`
    SELECT *
    FROM rounds
    WHERE championship_id = ?
      AND status = 'active'
    ORDER BY round_number DESC
    LIMIT 1
  `).bind(championship.id).first();

  if (round) {
    await finishExpiredRound(DB, championship, round);
  }

  round = await DB.prepare(`
    SELECT *
    FROM rounds
    WHERE championship_id = ?
      AND status = 'active'
    ORDER BY round_number DESC
    LIMIT 1
  `).bind(championship.id).first();

  championship = await DB.prepare(`
    SELECT *
    FROM championships
    WHERE id = ?
  `).bind(championship.id).first();

  if (!round && championship.status === 'active') {
    await createRound(DB, championship.id);

    round = await DB.prepare(`
      SELECT *
      FROM rounds
      WHERE championship_id = ?
        AND status = 'active'
      ORDER BY round_number DESC
      LIMIT 1
    `).bind(championship.id).first();
  }

  return { championship, round };
}

async function getCompletedRound(DB, championshipId) {
  const completed = await DB.prepare(`
    SELECT id, round_number, starts_at, ends_at
    FROM rounds
    WHERE championship_id = ?
      AND status = 'completed'
    ORDER BY round_number DESC
    LIMIT 1
  `).bind(championshipId).first();

  if (!completed) return null;

  const result = await DB.prepare(`
    SELECT celebrity_id, vote_count, eliminated_at
    FROM eliminations
    WHERE round_id = ?
    ORDER BY vote_count DESC, celebrity_id ASC
  `).bind(completed.id).all();

  return {
    id: completed.id,
    number: completed.round_number,
    startsAt: completed.starts_at,
    endsAt: completed.ends_at,
    eliminations: result.results || []
  };
}

export async function onRequestGet({ request, env }) {
  try {
    let voterId = getVoterId(request);
    let cookie = null;

    if (!voterId) {
      voterId = crypto.randomUUID();
      cookie = makeCookie(voterId);
    }

    await ensureActivityTable(env.DB);
    await ensureMessagesTable(env.DB);

    const { championship, round } =
      await getCurrentChampionship(env.DB);

    const lifetime = await env.DB.prepare(`
      SELECT celebrity_id, COUNT(*) AS votes
      FROM votes
      GROUP BY celebrity_id
    `).all();

    const contestants = await env.DB.prepare(`
      SELECT id, name, eliminated
      FROM celebrities
      ORDER BY name
    `).all();

    const eliminations = await env.DB.prepare(`
      SELECT celebrity_id, vote_count, eliminated_at, round_id
      FROM eliminations
      WHERE championship_id = ?
      ORDER BY eliminated_at DESC
    `).bind(championship.id).all();

    let roundVotes = { results: [] };
    let alreadyVoted = false;

    if (round) {
      roundVotes = await env.DB.prepare(`
        SELECT celebrity_id, COUNT(*) AS votes
        FROM round_votes
        WHERE round_id = ?
        GROUP BY celebrity_id
      `).bind(round.id).all();

      const existingVote = await env.DB.prepare(`
        SELECT id
        FROM round_votes
        WHERE round_id = ?
          AND voter_id = ?
      `).bind(round.id, voterId).first();

      alreadyVoted = Boolean(existingVote);
    }

    const lastCompletedRound = await getCompletedRound(
      env.DB,
      championship.id
    );

    const activity = await getActivityStats(
      env.DB,
      championship.id
    );

    return reply({
      votes: lifetime.results || [],
      canVote: Boolean(round) && !alreadyVoted,
      nextVoteAt: alreadyVoted && round ? round.ends_at : null,

      round: round ? {
        id: round.id,
        number: round.round_number,
        startsAt: round.starts_at,
        endsAt: round.ends_at,
        status: round.status
      } : null,

      championship: {
        id: championship.id,
        status: championship.status,
        champion: championship.champion
      },

      roundVotes: roundVotes.results || [],
      contestants: contestants.results || [],
      eliminations: eliminations.results || [],
      lastCompletedRound,

      liveVotes: activity.liveVotes,
      topCountries: activity.topCountries,
      graveyard: activity.graveyard,
      voteMessages: activity.voteMessages

    }, 200, cookie);

  } catch (error) {
    return reply({
      error: 'Could not load championship data.',
      details: error.message
    }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  try {
    const voterId = getVoterId(request);

    if (!voterId) {
      return reply({
        error: 'Please refresh the page and try again.'
      }, 403);
    }

    const body = await request.json();
    const celebrity = body.celebrity;

    if (
      typeof celebrity !== 'string' ||
      !CELEBRITIES.includes(celebrity)
    ) {
      return reply({
        error: 'Invalid celebrity selection.'
      }, 400);
    }

    let message = '';

    if (body.message !== undefined && body.message !== null) {
      if (typeof body.message !== 'string') {
        return reply({
          error: 'Invalid message.'
        }, 400);
      }

      message = body.message.trim();

      if (message.length > MAX_MESSAGE_LENGTH) {
        return reply({
          error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`
        }, 400);
      }
    }

    await ensureActivityTable(env.DB);
    await ensureMessagesTable(env.DB);

    const { championship, round } =
      await getCurrentChampionship(env.DB);

    if (championship.status !== 'active' || !round) {
      return reply({
        error: 'This championship has ended.'
      }, 409);
    }

    const endTime = new Date(
      round.ends_at.replace(' ', 'T') + 'Z'
    );

    if (endTime <= new Date()) {
      return reply({
        error: 'This round has ended. Refresh for the next round.'
      }, 409);
    }

    const contestant = await env.DB.prepare(`
      SELECT eliminated
      FROM celebrities
      WHERE id = ?
    `).bind(celebrity).first();

    if (!contestant || contestant.eliminated) {
      return reply({
        error: 'This celebrity is no longer in the competition.'
      }, 400);
    }

    const countryCode = getCountryCode(request);

    const statements = [
      env.DB.prepare(`
        INSERT INTO round_votes
        (round_id, celebrity_id, voter_id)
        VALUES (?, ?, ?)
      `).bind(round.id, celebrity, voterId),

      env.DB.prepare(`
        INSERT INTO votes
        (celebrity_id, voter_id)
        VALUES (?, ?)
      `).bind(celebrity, voterId),

      env.DB.prepare(`
        INSERT INTO vote_activity
        (championship_id, round_id, celebrity_id, country_code)
        VALUES (?, ?, ?, ?)
      `).bind(
        championship.id,
        round.id,
        celebrity,
        countryCode
      )
    ];

    if (message) {
      statements.push(
        env.DB.prepare(`
          INSERT INTO vote_messages
          (championship_id, round_id, celebrity_id, country_code, message)
          VALUES (?, ?, ?, ?, ?)
        `).bind(
          championship.id,
          round.id,
          celebrity,
          countryCode,
          message
        )
      );
    }

    try {
      await env.DB.batch(statements);

    } catch (error) {
      const errorMessage = String(error.message || '').toLowerCase();

      if (
        errorMessage.includes('unique') ||
        errorMessage.includes('constraint')
      ) {
        return reply({
          error: 'You have already voted in this round.'
        }, 429);
      }

      throw error;
    }

    return reply({
      success: true,
      message: 'Your vote has been recorded.',
      roundNumber: round.round_number
    });

  } catch (error) {
    return reply({
      error: 'Vote could not be recorded. Please try again.'
    }, 500);
  }
}
