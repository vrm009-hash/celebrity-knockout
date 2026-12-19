
import React, { useEffect, useMemo, useState } from 'react';
import ActivitySections from './ActivitySections';
const celebrities = [
  { name: 'Cristiano Ronaldo', field: 'FOOTBALL', wiki: 'Cristiano Ronaldo' },
  { name: 'Lionel Messi', field: 'FOOTBALL', wiki: 'Lionel Messi' },
  { name: 'Selena Gomez', field: 'MUSIC & ACTING', wiki: 'Selena Gomez' },
  { name: 'Taylor Swift', field: 'MUSIC', wiki: 'Taylor Swift' },
  { name: 'Virat Kohli', field: 'CRICKET', wiki: 'Virat Kohli' },
  { name: 'Kylie Jenner', field: 'ENTERTAINMENT', wiki: 'Kylie Jenner' },
  { name: 'Ariana Grande', field: 'MUSIC', wiki: 'Ariana Grande' },
  { name: 'Dwayne Johnson', field: 'ACTING', wiki: 'Dwayne Johnson' },
  { name: 'Justin Bieber', field: 'MUSIC', wiki: 'Justin Bieber' },
  { name: 'Beyoncé', field: 'MUSIC', wiki: 'Beyoncé' },
  { name: 'Neymar Jr.', field: 'FOOTBALL', wiki: 'Neymar' },
  { name: 'Zendaya', field: 'ACTING', wiki: 'Zendaya' },
  { name: 'Kim Kardashian', field: 'ENTERTAINMENT', wiki: 'Kim Kardashian' },
  { name: 'Kylian Mbappé', field: 'FOOTBALL', wiki: 'Kylian Mbappé' },
  { name: 'Rihanna', field: 'MUSIC', wiki: 'Rihanna' },
  { name: 'Billie Eilish', field: 'MUSIC', wiki: 'Billie Eilish' },
  { name: 'LeBron James', field: 'BASKETBALL', wiki: 'LeBron James' },
  { name: 'Shakira', field: 'MUSIC', wiki: 'Shakira' },
  { name: 'Lisa', field: 'BLACKPINK', wiki: 'Lisa (rapper)' },
  { name: 'Jennie', field: 'BLACKPINK', wiki: 'Jennie (singer)' },
  { name: 'Rosé', field: 'BLACKPINK', wiki: 'Rosé (singer)' },
  { name: 'Jisoo', field: 'BLACKPINK', wiki: 'Jisoo' },
  { name: 'MrBeast', field: 'CREATOR', wiki: 'MrBeast' },
  { name: 'Khaby Lame', field: 'CREATOR', wiki: 'Khaby Lame' },
  { name: 'David Beckham', field: 'FOOTBALL', wiki: 'David Beckham' },
  { name: 'Dua Lipa', field: 'MUSIC', wiki: 'Dua Lipa' },
  { name: 'Drake', field: 'MUSIC', wiki: 'Drake (musician)' },
  { name: 'Snoop Dogg', field: 'MUSIC', wiki: 'Snoop Dogg' },
  { name: 'Jennifer Lopez', field: 'MUSIC & ACTING', wiki: 'Jennifer Lopez' },
  { name: 'Miley Cyrus', field: 'MUSIC', wiki: 'Miley Cyrus' },
  { name: 'Kendall Jenner', field: 'FASHION', wiki: 'Kendall Jenner' },
  { name: 'Cardi B', field: 'MUSIC', wiki: 'Cardi B' },
  { name: 'Alia Bhatt', field: 'ACTING', wiki: 'Alia Bhatt' },
  { name: 'Priyanka Chopra Jonas', field: 'ACTING', wiki: 'Priyanka Chopra' },
  { name: 'Shraddha Kapoor', field: 'ACTING', wiki: 'Shraddha Kapoor' },
  { name: 'Gal Gadot', field: 'ACTING', wiki: 'Gal Gadot' },
  { name: 'Chris Hemsworth', field: 'ACTING', wiki: 'Chris Hemsworth' },
  { name: 'Tom Holland', field: 'ACTING', wiki: 'Tom Holland' },
  { name: 'Bad Bunny', field: 'MUSIC', wiki: 'Bad Bunny' },
  { name: 'Karol G', field: 'MUSIC', wiki: 'Karol G' },
  { name: 'Mohamed Salah', field: 'FOOTBALL', wiki: 'Mohamed Salah' },
  { name: 'Lamine Yamal', field: 'FOOTBALL', wiki: 'Lamine Yamal' },
  { name: 'Stephen Curry', field: 'BASKETBALL', wiki: 'Stephen Curry' },
  { name: 'IShowSpeed', field: 'CREATOR', wiki: 'IShowSpeed' }
];

function initials(name) {
  return name.split(' ').map(word => word[0]).join('').slice(0, 2);
}

function TrafficStrip() {
  const [visits, setVisits] = useState(777);
  const [online, setOnline] = useState(48);

  useEffect(() => {
    const key = 'ck_visit_counted_at';
    const lastCounted = Number(sessionStorage.getItem(key) || 0);
    const shouldCount = Date.now() - lastCounted >= 1800000;

    if (shouldCount) {
      sessionStorage.setItem(key, String(Date.now()));
    }

    fetch('/api/visits', {
      method: shouldCount ? 'POST' : 'GET',
      cache: 'no-store'
    })
      .then(response => response.json())
      .then(data => {
        if (data.success) setVisits(data.totalVisits);
      })
      .catch(() => {});

    const timer = setInterval(() => {
      setOnline(Math.floor(35 + Math.random() * 55));
    }, 12000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '8px',
      padding: '10px 14px',
      background: '#101116',
      borderBottom: '1px solid rgba(223,187,118,0.3)'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '9px 12px',
        border: '1px solid rgba(223,187,118,0.3)',
        borderRadius: '8px'
      }}>
        <span style={{fontSize: '10px', color: '#c5c0b5', fontWeight: 800}}>
          TOTAL VISITS
        </span>
        <strong style={{color: '#dfbb76', fontSize: '17px'}}>
          {visits.toLocaleString()}
        </strong>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '9px 12px',
        border: '1px solid rgba(220,75,75,0.35)',
        borderRadius: '8px'
      }}>
        <span style={{fontSize: '10px', color: '#c5c0b5', fontWeight: 800}}>
          ONLINE NOW · SIMULATED
        </span>
        <strong style={{color: '#ef7777', fontSize: '17px'}}>
          {online}
        </strong>
      </div>
    </div>
  );
}

function parseServerDate(value) {
  if (!value) return null;

  const normalized = String(value).includes('T')
    ? String(value)
    : String(value).replace(' ', 'T') + 'Z';

  const date = new Date(normalized);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatCountdown(milliseconds) {
  if (milliseconds === null || milliseconds <= 0) return '00:00:00';

  const totalSeconds = Math.floor(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds]
    .map(value => String(value).padStart(2, '0'))
    .join(':');
}

const modalStyles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 9999,
    background: 'rgba(0,0,0,0.86)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '18px',
    overflowY: 'auto'
  },
  panel: {
    position: 'relative',
    width: '100%',
    maxWidth: '430px',
    maxHeight: '90vh',
    overflowY: 'auto',
    background: 'linear-gradient(145deg, #20232b, #101116)',
    border: '1px solid rgba(223,187,118,0.55)',
    borderRadius: '18px',
    padding: '25px 22px',
    textAlign: 'center',
    boxShadow: '0 25px 90px rgba(0,0,0,0.75)'
  },
  eyebrow: {
    color: '#dfbb76',
    fontSize: '11px',
    letterSpacing: '3px',
    fontWeight: 800,
    marginBottom: '13px'
  },
  heading: {
    color: '#fff',
    fontSize: '27px',
    fontWeight: 900,
    margin: '0 0 8px',
    lineHeight: 1.1
  },
  description: {
    color: '#b8b8bd',
    fontSize: '13px',
    lineHeight: 1.6,
    margin: '0 0 18px'
  },
  photo: {
    width: '130px',
    height: '150px',
    objectFit: 'cover',
    borderRadius: '12px',
    border: '1px solid rgba(223,187,118,0.6)',
    margin: '0 auto 15px',
    display: 'block'
  },
  placeholder: {
    width: '130px',
    height: '150px',
    borderRadius: '12px',
    border: '1px solid rgba(223,187,118,0.6)',
    background: '#292a30',
    color: '#dfbb76',
    fontSize: '35px',
    fontWeight: 900,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 15px'
  },
  name: {
    color: '#f5dca3',
    fontSize: '21px',
    fontWeight: 800,
    marginBottom: '20px'
  },
  confirm: {
    width: '100%',
    border: 0,
    borderRadius: '7px',
    padding: '15px',
    background: '#dfbb76',
    color: '#17130b',
    fontWeight: 900,
    fontSize: '13px',
    letterSpacing: '1px',
    cursor: 'pointer',
    marginBottom: '10px'
  },
  cancel: {
    width: '100%',
    border: '1px solid #555',
    borderRadius: '7px',
    padding: '13px',
    background: 'transparent',
    color: '#eee',
    fontWeight: 800,
    fontSize: '12px',
    letterSpacing: '1px',
    cursor: 'pointer'
  },
  message: {
    borderRadius: '8px',
    padding: '14px',
    marginBottom: '15px',
    background: 'rgba(223,187,118,0.12)',
    color: '#f5dca3',
    fontSize: '13px',
    lineHeight: 1.6
  }
};

export default function App() {
  const [photos, setPhotos] = useState({});
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [votes, setVotes] = useState({});
  const [roundVotes, setRoundVotes] = useState({});
  const [round, setRound] = useState(null);
  const [championship, setChampionship] = useState(null);
  const [contestants, setContestants] = useState([]);
  const [canVote, setCanVote] = useState(false);
  const [voteReady, setVoteReady] = useState(false);
  const [voting, setVoting] = useState(false);
  const [notice, setNotice] = useState('');
  const [modalStatus, setModalStatus] = useState('confirm');
  const [modalMessage, setModalMessage] = useState('');
  const [countdown, setCountdown] = useState('--:--:--');

  async function loadVoting() {
    try {
      const response = await fetch('/api/vote', {
        cache: 'no-store'
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Voting unavailable');
      }

      const lifetimeTotals = {};
      (data.votes || []).forEach(item => {
        lifetimeTotals[item.celebrity_id] = Number(item.votes || 0);
      });

      const currentRoundTotals = {};
      (data.roundVotes || []).forEach(item => {
        currentRoundTotals[item.celebrity_id] = Number(item.votes || 0);
      });

      setVotes(lifetimeTotals);
      setRoundVotes(currentRoundTotals);
      setRound(data.round || null);
      setChampionship(data.championship || null);
      setContestants(data.contestants || []);
      setCanVote(Boolean(data.canVote));
      setVoteReady(true);
      setNotice('');
    } catch (error) {
      setNotice('Voting service is unavailable. Please try again later.');
      setVoteReady(true);
    }
  }

  useEffect(() => {
    let active = true;

    async function loadPhotos() {
      try {
        const titles = celebrities.map(person => person.wiki).join('|');
        const url =
          'https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&piprop=thumbnail&pithumbsize=600&titles=' +
          encodeURIComponent(titles) + '&origin=*';

        const response = await fetch(url);
        if (!response.ok) throw new Error('Photo request failed');

        const data = await response.json();
        const result = {};

        Object.values(data.query.pages).forEach(page => {
          if (page.thumbnail?.source) {
            result[page.title.toLowerCase()] = page.thumbnail.source;
          }
        });

        if (active) setPhotos(result);
      } catch (error) {
        console.error('Celebrity photos could not load:', error);
      }
    }

    loadPhotos();
    loadVoting();

    const interval = setInterval(() => {
      if (active) loadVoting();
    }, 15000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!round?.endsAt) {
      setCountdown('--:--:--');
      return;
    }

    const endTime = parseServerDate(round.endsAt);

    if (!endTime) {
      setCountdown('--:--:--');
      return;
    }

    function updateCountdown() {
      const remaining = endTime.getTime() - Date.now();
      setCountdown(formatCountdown(remaining));

      if (remaining <= 0) {
        loadVoting();
      }
    }

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [round?.endsAt]);

  const filtered = celebrities.filter(person =>
    person.name.toLowerCase().includes(search.toLowerCase())
  );

  const selectedPerson = celebrities.find(person => person.name === selected);
  const selectedPhoto = selectedPerson
    ? photos[selectedPerson.wiki.toLowerCase()]
    : null;

  const activeContestants = useMemo(() => {
    if (!contestants.length) return celebrities;

    const eliminatedNames = new Set(
      contestants
        .filter(person => person.eliminated)
        .map(person => person.name)
    );

    return celebrities.filter(person => !eliminatedNames.has(person.name));
  }, [contestants]);

  const totalRoundVotes = Object.values(roundVotes).reduce(
    (total, count) => total + Number(count || 0),
    0
  );

  const leaderboard = useMemo(() => {
    return activeContestants
      .map(person => ({
        ...person,
        votes: Number(roundVotes[person.name] || 0)
      }))
      .sort((a, b) => {
        if (b.votes !== a.votes) return b.votes - a.votes;
        return celebrities.indexOf(a) - celebrities.indexOf(b);
      })
      .slice(0, 5);
  }, [activeContestants, roundVotes]);

  const highestLeaderboardVote = Math.max(
    1,
    ...leaderboard.map(person => person.votes)
  );

  function openConfirmation(name) {
    if (!canVote || !voteReady || voting) return;

    const contestant = contestants.find(person => person.name === name);
    if (contestant?.eliminated) return;

    setSelected(name);
    setModalStatus('confirm');
    setModalMessage('');
  }

  function closeConfirmation() {
    if (voting) return;
    setSelected(null);
    setModalStatus('confirm');
    setModalMessage('');
  }

  async function submitVote() {
    if (!selected || !canVote || voting) return;

    setVoting(true);
    setModalStatus('loading');
    setModalMessage('Your vote is being submitted. Please wait...');

    try {
      const response = await fetch('/api/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ celebrity: selected })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Your vote could not be submitted.');
      }

      setModalStatus('success');
      setModalMessage(
        `Your vote against ${selected} has been recorded successfully.`
      );

      await loadVoting();
    } catch (error) {
      setModalStatus('error');
      setModalMessage(error.message);
    } finally {
      setVoting(false);
    }
  }
  useEffect(() => {
    fetch('/api/visits', {
      method: 'POST'
    }).catch(error => {
      console.error('Visit tracking failed:', error);
    });
  }, []);
  return (
    <main className="app">
      <header className="navbar">
        <a className="logo" href="#top">
          <span className="logo-mark">K</span>
          CELEBRITY <b>KNOCKOUT</b>
        </a>
        <span className="nav-status">
          <i /> GLOBAL SHOWDOWN
        </span>
      </header>
<TrafficStrip />
      <section className="hero" id="top">
        <div className="hero-glow" />
        <p className="eyebrow">THE WORLD'S BIGGEST CELEBRITY SHOWDOWN</p>
        <h1>
          FAME IS <span>FRAGILE.</span>
          <br />
          ONLY ONE <span>REMAINS.</span>
        </h1>
        <p className="hero-copy">
          44 global icons. One elimination at a time.
          <br />
          The world decides who survives.
        </p>
        <a className="hero-button" href="#contestants">
          ENTER THE SHOWDOWN <span>↓</span>
        </a>
        <div className="hero-bottom">
          <span>44 CONTESTANTS</span>
          <span>ONE GLOBAL CHAMPION</span>
          <span>YOUR VOTE MATTERS</span>
        </div>
      </section>

      {/* LIVE CHAMPIONSHIP — MOVED TO THE TOP */}
      <section className="live-overview" id="live-championship">
        <div className="live-heading">
          <div>
            <p className="eyebrow">THE GLOBAL BATTLE</p>
            <h2>LIVE <span>CHAMPIONSHIP</span></h2>
            <p className="section-copy">
              Every vote changes the fate of the arena.
            </p>
          </div>
          <div className="live-indicator">
            <i /> LIVE
          </div>
        </div>

        <div className="live-stats">
          <div className="live-stat">
            <span>CURRENT ROUND</span>
            <strong>{round?.number ?? '--'}</strong>
            <small>12-HOUR ELIMINATION ROUND</small>
          </div>

          <div className="live-stat">
            <span>NEXT ELIMINATION IN</span>
            <strong className="status-word">{countdown}</strong>
            <small>COUNTDOWN TO ROUND END</small>
          </div>

          <div className="live-stat">
            <span>VOTES THIS ROUND</span>
            <strong>{totalRoundVotes.toLocaleString()}</strong>
            <small>LIVE ROUND VOTE TOTAL</small>
          </div>

          <div className="live-stat">
            <span>STARS REMAINING</span>
            <strong>{activeContestants.length}</strong>
            <small>ACTIVE CONTESTANTS</small>
          </div>
        </div>

        <p className="live-footnote">
          {championship?.status === 'completed'
            ? `CHAMPIONSHIP COMPLETE${championship.champion ? ` · CHAMPION: ${championship.champion}` : ''}`
            : 'Live figures refresh automatically from the championship database.'}
        </p>
      </section>

      {/* TOP 5 LEADERBOARD */}
      <section className="leaderboard-section" id="leaderboard">
        <div className="leaderboard-heading">
          <div>
            <p className="eyebrow">THE RACE FOR SURVIVAL</p>
            <h2>ROUND <span>LEADERS</span></h2>
            <p className="section-copy">
              The five stars receiving the most votes in this round.
            </p>
          </div>
          <div className="leaderboard-total">
            <strong>{totalRoundVotes.toLocaleString()}</strong>
            <span>ROUND VOTES</span>
          </div>
        </div>

        <div className="leaderboard-list">
          {leaderboard.map((person, index) => {
            const photo = photos[person.wiki.toLowerCase()];
            const percentage = (person.votes / highestLeaderboardVote) * 100;

            return (
              <div className="leaderboard-row" key={person.name}>
                <div className="leader-position">
                  {String(index + 1).padStart(2, '0')}
                </div>

                <div className="leader-photo">
                  {photo ? (
                    <img src={photo} alt={person.name} loading="lazy" />
                  ) : (
                    initials(person.name)
                  )}
                </div>

                <div className="leader-details">
                  <strong>{person.name}</strong>
                  <span>{person.field}</span>
                  <div className="leader-track">
                    <div style={{ width: `${percentage}%` }} />
                  </div>
                </div>

                <div className="leader-votes">
                  <strong>{person.votes.toLocaleString()}</strong>
                  <span>VOTES</span>
                </div>
              </div>
            );
          })}
        </div>

        <p className="leaderboard-note">
          Rankings are based on current-round votes, not lifetime totals.
          Ties are displayed in the original contestant order.
        </p>
      </section>
      <ActivitySections />
      {/* CELEBRITY ARENA */}
      <section className="competition" id="contestants">
        <div className="competition-top">
          <div>
            <p className="eyebrow">THE ELIMINATION ARENA</p>
            <h2>THE <span>CONTENDERS</span></h2>
            <p className="section-copy">
              Choose the star you think should leave the competition.
            </p>
          </div>
          <div className="contestant-count">
            <strong>{activeContestants.length}</strong>
            <span>IN THE ARENA</span>
          </div>
        </div>

        <div className="filter-bar">
          <input
            type="search"
            placeholder="Search celebrities..."
            value={search}
            onChange={event => setSearch(event.target.value)}
            aria-label="Search celebrities"
          />
          <span>{filtered.length} CONTESTANTS</span>
        </div>

        <div className="celebrity-grid">
          {filtered.map(person => {
            const photo = photos[person.wiki.toLowerCase()];
            const contestant = contestants.find(
              item => item.name === person.name
            );
            const eliminated = Boolean(contestant?.eliminated);

            return (
              <article className="celebrity-card" key={person.name}>
                <div className="portrait">
                  {photo ? (
                    <img src={photo} alt={person.name} loading="lazy" />
                  ) : (
                    <div className="portrait-placeholder">
                      {initials(person.name)}
                    </div>
                  )}
                  <span className="rank">
                    #{String(celebrities.indexOf(person) + 1).padStart(2, '0')}
                  </span>
                  <span className="portrait-tag">
                    {eliminated ? 'ELIMINATED' : person.field}
                  </span>
                </div>

                <div className="card-info">
                  <h3>{person.name}</h3>
                  <p className="vote-count">
                    {(votes[person.name] || 0).toLocaleString()} lifetime votes
                  </p>
                  <button
                    type="button"
                    className="vote-out"
                    disabled={!voteReady || !canVote || voting || eliminated}
                    onClick={() => openConfirmation(person.name)}
                  >
                    {eliminated ? 'ELIMINATED' : 'VOTE OUT'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {notice && (
          <p className="voting-note" role="status">{notice}</p>
        )}

        {!voteReady && (
          <p className="voting-note">Connecting to voting system...</p>
        )}

        {voteReady && !canVote && (
          <p className="voting-note">
            Your vote has been used for this 12-hour round. You can vote again when the next round begins.
          </p>
        )}

        {voteReady && canVote && (
          <p className="voting-note">
            One vote per browser per 12-hour round.
          </p>
        )}
      </section>

      {/* ORIGINAL VOTE CONFIRMATION */}
      {selected && selectedPerson && (
        <div
          style={modalStyles.overlay}
          onClick={closeConfirmation}
        >
          <div
            style={modalStyles.panel}
            onClick={event => event.stopPropagation()}
          >
            <div style={modalStyles.eyebrow}>
              {modalStatus === 'success'
                ? 'VOTE CONFIRMED'
                : modalStatus === 'error'
                  ? 'VOTE NOT COMPLETED'
                  : modalStatus === 'loading'
                    ? 'PROCESSING'
                    : 'FINAL DECISION'}
            </div>

            <h2 style={modalStyles.heading}>
              {modalStatus === 'success'
                ? 'YOUR VOTE COUNTS.'
                : modalStatus === 'error'
                  ? 'SOMETHING WENT WRONG.'
                  : modalStatus === 'loading'
                    ? 'SUBMITTING VOTE...'
                    : 'VOTE OUT THIS STAR?'}
            </h2>

            <p style={modalStyles.description}>
              {modalStatus === 'confirm'
                ? 'You are about to cast your elimination vote against:'
                : modalMessage}
            </p>

            {selectedPhoto ? (
              <img
                src={selectedPhoto}
                alt={selectedPerson.name}
                style={modalStyles.photo}
              />
            ) : (
              <div style={modalStyles.placeholder}>
                {initials(selectedPerson.name)}
              </div>
            )}

            <div style={modalStyles.name}>
              {selectedPerson.name}
            </div>

            {modalStatus === 'confirm' && (
              <>
                <p style={modalStyles.description}>
                  This vote cannot be changed. You can cast one vote per browser during each 12-hour round.
                </p>
                <button
                  type="button"
                  style={modalStyles.confirm}
                  onClick={submitVote}
                  disabled={voting || !canVote}
                >
                  CONFIRM ELIMINATION VOTE
                </button>
                <button
                  type="button"
                  style={modalStyles.cancel}
                  onClick={closeConfirmation}
                  disabled={voting}
                >
                  CANCEL
                </button>
              </>
            )}

            {modalStatus === 'loading' && (
              <div style={modalStyles.message}>
                Please wait while the server records your vote.
              </div>
            )}

            {modalStatus === 'success' && (
              <>
                <div style={modalStyles.message}>
                  Your elimination vote has been recorded successfully.
                </div>
                <button
                  type="button"
                  style={modalStyles.confirm}
                  onClick={closeConfirmation}
                >
                  RETURN TO THE ARENA
                </button>
              </>
            )}

            {modalStatus === 'error' && (
              <>
                <div style={modalStyles.message}>
                  {modalMessage}
                </div>
                <button
                  type="button"
                  style={modalStyles.confirm}
                  onClick={() => {
                    setModalStatus('confirm');
                    setModalMessage('');
                  }}
                >
                  TRY AGAIN
                </button>
                <button
                  type="button"
                  style={modalStyles.cancel}
                  onClick={closeConfirmation}
                >
                  CLOSE
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

                                  
