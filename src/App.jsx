
import React, { useEffect, useState } from 'react';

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

function getCountdown(target) {
  if (!target) return '--:--:--';

  const normalized = target.includes('T')
    ? target
    : target.replace(' ', 'T') + 'Z';

  const remaining = Math.max(0, new Date(normalized).getTime() - Date.now());

  const hours = Math.floor(remaining / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  return [hours, minutes, seconds]
    .map(value => String(value).padStart(2, '0'))
    .join(':');
}

const overlay = {
  position: 'fixed',
  inset: 0,
  zIndex: 9999,
  background: 'rgba(0,0,0,0.91)',
  backdropFilter: 'blur(14px)',
  WebkitBackdropFilter: 'blur(14px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '18px',
  overflowY: 'auto'
};

const panel = {
  width: '100%',
  maxWidth: '430px',
  maxHeight: '90vh',
  overflowY: 'auto',
  background: 'linear-gradient(145deg,#20232b,#101116)',
  border: '1px solid rgba(223,187,118,.55)',
  borderRadius: '18px',
  padding: '25px 22px',
  textAlign: 'center',
  boxShadow: '0 25px 90px rgba(0,0,0,.75)'
};

const goldButton = {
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
};

const darkButton = {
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
};

export default function App() {
  const [photos, setPhotos] = useState({});
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [votes, setVotes] = useState({});
  const [roundVotes, setRoundVotes] = useState({});
  const [contestantStatus, setContestantStatus] = useState({});
  const [eliminations, setEliminations] = useState([]);
  const [round, setRound] = useState(null);
  const [championship, setChampionship] = useState(null);
  const [timeLeft, setTimeLeft] = useState('--:--:--');
  const [tab, setTab] = useState('active');
  const [canVote, setCanVote] = useState(false);
  const [voteReady, setVoteReady] = useState(false);
  const [voting, setVoting] = useState(false);
  const [notice, setNotice] = useState('');
  const [modalStatus, setModalStatus] = useState('confirm');
  const [modalMessage, setModalMessage] = useState('');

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

    async function loadVoting() {
      try {
        const response = await fetch('/api/vote', { cache: 'no-store' });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Voting unavailable');
        }

        if (!active) return;

        const lifetimeTotals = {};
        (data.votes || []).forEach(item => {
          lifetimeTotals[item.celebrity_id] = Number(item.votes);
        });

        const currentRoundTotals = {};
        (data.roundVotes || []).forEach(item => {
          currentRoundTotals[item.celebrity_id] = Number(item.votes);
        });

        const status = {};
        (data.contestants || []).forEach(item => {
          status[item.name] = Boolean(item.eliminated);
        });

        setVotes(lifetimeTotals);
        setRoundVotes(currentRoundTotals);
        setContestantStatus(status);
        setEliminations(data.eliminations || []);
        setRound(data.round || null);
        setChampionship(data.championship || null);
        setCanVote(Boolean(data.canVote));
        setVoteReady(true);
        setNotice('');
      } catch (error) {
        if (active) {
          setNotice('Voting service is temporarily unavailable. Please refresh shortly.');
          setVoteReady(true);
        }
      }
    }

    loadPhotos();
    loadVoting();

    const refresh = setInterval(loadVoting, 15000);

    return () => {
      active = false;
      clearInterval(refresh);
    };
  }, []);

  useEffect(() => {
    function updateClock() {
      setTimeLeft(getCountdown(round?.endsAt));
    }

    updateClock();
    const timer = setInterval(updateClock, 1000);

    return () => clearInterval(timer);
  }, [round]);

  const activeCelebrities = celebrities.filter(
    person => !contestantStatus[person.name]
  );

  const eliminatedCelebrities = celebrities.filter(
    person => contestantStatus[person.name]
  );

  const visibleCelebrities = (
    tab === 'active'
      ? activeCelebrities
      : tab === 'eliminated'
        ? eliminatedCelebrities
        : celebrities
  ).filter(person =>
    person.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalLifetimeVotes = Object.values(votes).reduce(
    (sum, count) => sum + count,
    0
  );

  const totalRoundVotes = Object.values(roundVotes).reduce(
    (sum, count) => sum + count,
    0
  );

  const highestVotes = Math.max(0, ...Object.values(roundVotes));

  const leaderboard = celebrities
    .filter(person => !contestantStatus[person.name])
    .map((person, index) => ({
      ...person,
      originalIndex: index,
      voteCount: roundVotes[person.name] || 0
    }))
    .sort((a, b) =>
      b.voteCount - a.voteCount || a.originalIndex - b.originalIndex
    )
    .slice(0, 10);

  const selectedPerson = celebrities.find(
    person => person.name === selected
  );

  const selectedPhoto = selectedPerson
    ? photos[selectedPerson.wiki.toLowerCase()]
    : null;

  function openConfirmation(name) {
    if (!canVote || !voteReady || voting) return;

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
    setModalMessage('Recording your decision...');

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

      setVotes(previous => ({
        ...previous,
        [selected]: (previous[selected] || 0) + 1
      }));

      setRoundVotes(previous => ({
        ...previous,
        [selected]: (previous[selected] || 0) + 1
      }));

      setCanVote(false);
      setModalStatus('reveal');
      setModalMessage(
        'Your vote against ' + selected + ' has been recorded successfully.'
      );
    } catch (error) {
      setModalStatus('error');
      setModalMessage(error.message);
    } finally {
      setVoting(false);
    }
  }

  return (
    <main className="app">
      <style>{`
        @keyframes revealEnter {
          from { opacity: 0; transform: translateY(28px) scale(.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes goldPulse {
          0%,100% { opacity: .45; transform: scale(.96); }
          50% { opacity: .9; transform: scale(1.05); }
        }
        @keyframes revealText {
          from { opacity: 0; letter-spacing: 12px; }
          to { opacity: 1; letter-spacing: 3px; }
        }
        .knockout-reveal {
          animation: revealEnter .75s cubic-bezier(.2,.8,.2,1) both;
        }
        .knockout-glow {
          position: absolute;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          background: radial-gradient(circle,rgba(223,187,118,.2),transparent 70%);
          animation: goldPulse 3s ease-in-out infinite;
          pointer-events: none;
        }
        .knockout-reveal-title {
          animation: revealText 1s ease both;
        }
        .knockout-photo {
          width: min(58vw,230px);
          height: min(58vw,270px);
          object-fit: cover;
          border-radius: 12px;
          border: 1px solid rgba(223,187,118,.8);
          box-shadow: 0 0 45px rgba(223,187,118,.17);
          position: relative;
        }
        .knockout-back {
          width: 100%;
          max-width: 310px;
          padding: 16px;
          border: 0;
          border-radius: 6px;
          background: linear-gradient(100deg,#c69b53,#f5dca3,#c69b53);
          color: #17130b;
          font-weight: 900;
          letter-spacing: 1.5px;
          cursor: pointer;
          margin-top: 12px;
        }
        .round-command {
          margin: 30px auto;
          padding: 25px 20px;
          max-width: 1100px;
          border: 1px solid rgba(223,187,118,.35);
          background: linear-gradient(135deg,rgba(223,187,118,.09),rgba(12,14,19,.92));
          border-radius: 12px;
          text-align: center;
        }
        .round-command h2 {
          font-size: clamp(23px,5vw,38px);
          margin: 8px 0;
        }
        .round-clock {
          color: #f5dca3;
          font-size: clamp(34px,8vw,58px);
          font-weight: 900;
          letter-spacing: 3px;
          margin: 12px 0;
          font-variant-numeric: tabular-nums;
        }
        .round-meta {
          display: flex;
          justify-content: center;
          gap: 25px;
          flex-wrap: wrap;
          margin-top: 20px;
        }
        .round-meta div {
          display: grid;
          gap: 5px;
        }
        .round-meta strong {
          color: #f5dca3;
          font-size: 23px;
        }
        .round-meta span {
          color: #999;
          font-size: 10px;
          letter-spacing: 1px;
        }
        .arena-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 22px 0;
        }
        .arena-tab {
          border: 1px solid rgba(223,187,118,.35);
          background: transparent;
          color: #bbb;
          border-radius: 5px;
          padding: 11px 15px;
          font-weight: 800;
          font-size: 11px;
          cursor: pointer;
        }
        .arena-tab.active {
          color: #17130b;
          background: #dfbb76;
          border-color: #dfbb76;
        }
        .graveyard {
          max-width: 1100px;
          margin: 45px auto;
          padding: 25px 18px;
          border: 1px solid rgba(180,65,65,.35);
          background: linear-gradient(145deg,rgba(90,15,20,.13),rgba(12,12,15,.9));
          border-radius: 12px;
        }
        .graveyard h2 {
          color: #e6b2a8;
        }
        .graveyard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill,minmax(145px,1fr));
          gap: 13px;
          margin-top: 20px;
        }
        .grave-card {
          padding: 12px;
          background: rgba(255,255,255,.035);
          border: 1px solid rgba(255,255,255,.08);
          border-radius: 8px;
          text-align: center;
        }
        .grave-card img {
          width: 75px;
          height: 75px;
          border-radius: 50%;
          object-fit: cover;
          filter: grayscale(1);
          margin-bottom: 8px;
        }
        .grave-card strong {
          display: block;
          color: #ddd;
          font-size: 12px;
        }
        .grave-card span {
          color: #bd8880;
          font-size: 10px;
        }
        .champion-panel {
          max-width: 1100px;
          margin: 25px auto;
          padding: 35px 18px;
          text-align: center;
          border: 1px solid #dfbb76;
          background: radial-gradient(circle,rgba(223,187,118,.16),transparent 75%);
          border-radius: 12px;
        }
        .champion-panel h2 {
          color: #f5dca3;
          font-size: 32px;
        }
        @media(max-width:600px) {
          .round-command {
            margin: 20px 12px;
            padding: 22px 12px;
          }
          .round-meta {
            gap: 18px;
          }
          .arena-tabs {
            gap: 6px;
          }
          .arena-tab {
            padding: 10px 11px;
          }
        }
      `}</style>

      <header className="navbar">
        <a className="logo" href="#top">
          <span className="logo-mark">K</span>
          CELEBRITY <b>KNOCKOUT</b>
        </a>
        <span className="nav-status"><i /> GLOBAL SHOWDOWN</span>
      </header>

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

      <section className="round-command">
        <p className="eyebrow">THE CHAMPIONSHIP</p>
        <h2>
          {championship?.status === 'completed'
            ? 'CHAMPIONSHIP COMPLETE'
            : `ROUND ${round?.number || '—'}`}
        </h2>
        <div className="round-clock">
          {round ? timeLeft : '--:--:--'}
        </div>
        <p className="section-copy">
          {championship?.status === 'completed'
            ? 'The final result has been decided.'
            : 'TIME UNTIL THE ROUND CLOSES'}
        </p>
        <div className="round-meta">
          <div>
            <strong>{activeCelebrities.length}</strong>
            <span>STILL IN THE ARENA</span>
          </div>
          <div>
            <strong>{totalRoundVotes.toLocaleString()}</strong>
            <span>VOTES THIS ROUND</span>
          </div>
          <div>
            <strong>{eliminatedCelebrities.length}</strong>
            <span>IN THE GRAVEYARD</span>
          </div>
        </div>
        <p className="live-footnote">
          One vote per browser per 12-hour round. The highest-voted contestant is eliminated.
          If there's a tie for the highest votes, every tied contestant is eliminated.
        </p>
      </section>

      {championship?.status === 'completed' && championship.champion && (
        <section className="champion-panel">
          <p className="eyebrow">THE LAST ONE STANDING</p>
          <h2>{championship.champion}</h2>
          <p>CHAMPION OF CELEBRITY KNOCKOUT</p>
        </section>
      )}

      <section className="live-overview">
        <div className="live-heading">
          <div>
            <p className="eyebrow">THE GLOBAL COUNT</p>
            <h2>THE WORLD IS <span>VOTING.</span></h2>
          </div>
          <div className="live-indicator"><i /> LIVE DATA</div>
        </div>

        <div className="live-stats">
          <div className="live-stat">
            <span>LIFETIME VOTES</span>
            <strong>{totalLifetimeVotes.toLocaleString()}</strong>
            <small>ALL RECORDED VOTES</small>
          </div>
          <div className="live-stat">
            <span>ROUND VOTES</span>
            <strong>{totalRoundVotes.toLocaleString()}</strong>
            <small>CURRENT ROUND ONLY</small>
          </div>
          <div className="live-stat">
            <span>STILL COMPETING</span>
            <strong>{activeCelebrities.length}</strong>
            <small>ACTIVE CONTESTANTS</small>
          </div>
        </div>

        <p className="live-footnote">
          Voting totals refresh automatically every 15 seconds.
        </p>
      </section>

      <section className="leaderboard-section">
        <div className="leaderboard-heading">
          <div>
            <p className="eyebrow">THE CURRENT ROUND</p>
            <h2>ELIMINATION <span>LEADERBOARD</span></h2>
            <p className="section-copy">
              The active celebrities receiving the most votes against them this round.
            </p>
          </div>
          <div className="leaderboard-total">
            <strong>{totalRoundVotes.toLocaleString()}</strong>
            <span>ROUND VOTES</span>
          </div>
        </div>

        <div className="leaderboard-list">
          {leaderboard.map((person, index) => {
            const percentage = highestVotes
              ? Math.round((person.voteCount / highestVotes) * 100)
              : 0;

            return (
              <div className="leaderboard-row" key={person.name}>
                <span className="leader-position">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="leader-photo">
                  {photos[person.wiki.toLowerCase()] ? (
                    <img src={photos[person.wiki.toLowerCase()]} alt="" />
                  ) : (
                    <span>{initials(person.name)}</span>
                  )}
                </div>
                <div className="leader-details">
                  <strong>{person.name}</strong>
                  <span>{person.field}</span>
                  <div className="leader-track">
                    <div style={{ width: percentage + '%' }} />
                  </div>
                </div>
                <div className="leader-votes">
                  <strong>{person.voteCount.toLocaleString()}</strong>
                  <span>VOTES</span>
                </div>
              </div>
            );
          })}
        </div>
        <p className="leaderboard-note">
          Rankings show votes against contestants in the current round.
        </p>
      </section>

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
            <strong>{activeCelebrities.length}</strong>
            <span>STILL IN THE ARENA</span>
          </div>
        </div>

        <div className="arena-tabs">
          <button
            className={'arena-tab ' + (tab === 'active' ? 'active' : '')}
            onClick={() => setTab('active')}
          >
            IN THE ARENA ({activeCelebrities.length})
          </button>
          <button
            className={'arena-tab ' + (tab === 'eliminated' ? 'active' : '')}
            onClick={() => setTab('eliminated')}
          >
            ELIMINATED ({eliminatedCelebrities.length})
          </button>
          <button
            className={'arena-tab ' + (tab === 'all' ? 'active' : '')}
            onClick={() => setTab('all')}
          >
            ALL 44
          </button>
        </div>

        <div className="filter-bar">
          <input
            type="search"
            placeholder="Search celebrities..."
            value={search}
            onChange={event => setSearch(event.target.value)}
            aria-label="Search celebrities"
          />
          <span>{visibleCelebrities.length} CONTESTANTS</span>
        </div>

        <div className="celebrity-grid">
          {visibleCelebrities.map(person => {
            const photo = photos[person.wiki.toLowerCase()];
            const count = roundVotes[person.name] || 0;
            const pressure = highestVotes
              ? Math.round((count / highestVotes) * 100)
              : 0;
            const eliminated = Boolean(contestantStatus[person.name]);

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
                  <span className="portrait-tag">{person.field}</span>
                </div>

                <div className="card-info">
                  <h3>{person.name}</h3>
                  <p className="vote-count">
                    {eliminated
                      ? 'ELIMINATED'
                      : count.toLocaleString() + ' votes this round'}
                  </p>

                  {!eliminated && (
                    <>
                      <div className="pressure-label">
                        <span>VOTE PRESSURE</span>
                        <strong>{pressure}%</strong>
                      </div>
                      <div className="pressure-track">
                        <div style={{ width: pressure + '%' }} />
                      </div>
                    </>
                  )}

                  <button
                    className="vote-out"
                    disabled={
                      !voteReady ||
                      !canVote ||
                      voting ||
                      eliminated ||
                      championship?.status === 'completed'
                    }
                    onClick={() => openConfirmation(person.name)}
                  >
                    {eliminated ? 'ELIMINATED' : 'VOTE OUT'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {visibleCelebrities.length === 0 && (
          <p className="voting-note">No contestants found in this section.</p>
        )}

        {notice && <p className="voting-note" role="status">{notice}</p>}

        {!voteReady && (
          <p className="voting-note">Connecting to voting system...</p>
        )}

        {voteReady && !canVote && championship?.status !== 'completed' && (
          <p className="voting-note">
            Your vote for this round has been used. You can vote again when the next round begins.
          </p>
        )}

        {voteReady && canVote && (
          <p className="voting-note">One vote per browser per 12-hour round.</p>
        )}
      </section>

      <section className="graveyard">
        <p className="eyebrow">THE FALLEN</p>
        <h2>THE GRAVEYARD</h2>
        <p className="section-copy">
          Every eliminated contestant is remembered here.
        </p>

        {eliminatedCelebrities.length === 0 ? (
          <p className="voting-note">
            No celebrities have been eliminated yet. The first reveal awaits.
          </p>
        ) : (
          <div className="graveyard-grid">
            {eliminations.map(item => {
              const person = celebrities.find(
                entry => entry.name === item.celebrity_id
              );

              if (!person) return null;

              const photo = photos[person.wiki.toLowerCase()];

              return (
                <div className="grave-card" key={item.celebrity_id}>
                  {photo ? (
                    <img src={photo} alt={person.name} />
                  ) : (
                    <div className="portrait-placeholder">
                      {initials(person.name)}
                    </div>
                  )}
                  <strong>{person.name}</strong>
                  <span>
                    ELIMINATED · {Number(item.vote_count).toLocaleString()} VOTES
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <footer className="footer">
        <div className="footer-logo">CELEBRITY <b>KNOCKOUT</b></div>
        <p>GLOBAL FAME. ONE LAST SURVIVOR.</p>
        <span>© 2026 CELEBRITY KNOCKOUT</span>
      </footer>

      {selected && modalStatus !== 'reveal' && (
        <div style={overlay}>
          <section style={panel} role="dialog" aria-modal="true">
            <p style={{
              color: '#dfbb76',
              fontSize: '11px',
              letterSpacing: '3px',
              fontWeight: 800
            }}>
              {modalStatus === 'error' ? 'VOTE NOT COMPLETED' : 'YOUR DECISION'}
            </p>

            <h2 style={{ color: '#fff', fontSize: '27px', margin: '10px 0' }}>
              {modalStatus === 'error'
                ? 'PLEASE TRY AGAIN'
                : modalStatus === 'loading'
                  ? 'RECORDING VOTE'
                  : 'CONFIRM ELIMINATION'}
            </h2>

            <p style={{ color: '#b8b8bd', fontSize: '13px', lineHeight: 1.6 }}>
              {modalStatus === 'error'
                ? 'Your vote could not be completed.'
                : 'Are you sure you want to vote this celebrity out of the competition?'}
            </p>

            {selectedPhoto ? (
              <img
                src={selectedPhoto}
                alt={selected}
                style={{
                  width: '130px',
                  height: '150px',
                  objectFit: 'cover',
                  borderRadius: '12px',
                  margin: '12px auto',
                  display: 'block'
                }}
              />
            ) : (
              <div style={{
                width: '130px',
                height: '100px',
                margin: '15px auto',
                padding: '25px',
                color: '#dfbb76',
                background: '#25221c',
                borderRadius: '12px',
                display: 'grid',
                placeItems: 'center',
                fontSize: '25px',
                fontWeight: 900
              }}>
                {initials(selected)}
              </div>
            )}

            <h3 style={{ color: '#f5dca3', margin: '8px 0 20px' }}>
              {selected}
            </h3>

            {modalStatus === 'loading' && (
              <p style={{ color: '#f5dca3', padding: '12px' }}>
                ⏳ Recording your decision...
              </p>
            )}

            {modalStatus === 'error' && (
              <p style={{ color: '#f5dca3', padding: '12px' }}>
                {modalMessage}
              </p>
            )}

            {modalStatus === 'confirm' && (
              <>
                <button style={goldButton} onClick={submitVote}>
                  CONFIRM VOTE
                </button>
                <button style={darkButton} onClick={closeConfirmation}>
                  CANCEL
                </button>
              </>
            )}

            {modalStatus === 'error' && (
              <button style={goldButton} onClick={closeConfirmation}>
                CLOSE
              </button>
            )}
          </section>
        </div>
      )}

      {selected && modalStatus === 'reveal' && (
        <div style={{
          ...overlay,
          background: 'radial-gradient(circle at center, #292216 0%, #09090b 65%)'
        }}>
          <div
            className="knockout-glow"
            style={{
              width: 'min(80vw, 430px)',
              height: 'min(80vw, 430px)'
            }}
          />

          <section
            className="knockout-reveal"
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '520px',
              textAlign: 'center',
              padding: '25px 15px'
            }}
          >
            <p style={{
              color: '#dfbb76',
              letterSpacing: '4px',
              fontSize: '11px',
              fontWeight: 900
            }}>
              CELEBRITY KNOCKOUT
            </p>

            <h1
              className="knockout-reveal-title"
              style={{
                color: '#f5dca3',
                fontSize: 'clamp(25px, 7vw, 42px)',
                margin: '22px 0',
                fontWeight: 900
              }}
            >
              YOUR VOTE IS IN.
            </h1>

            {selectedPhoto && (
              <img
                className="knockout-photo"
                src={selectedPhoto}
                alt={selected}
              />
            )}

            <h2 style={{
              color: '#fff',
              fontSize: 'clamp(25px, 6vw, 36px)',
              margin: '20px 0 8px'
            }}>
              {selected}
            </h2>

            <p style={{
              color: '#dfbb76',
              letterSpacing: '2px',
              fontWeight: 900,
              fontSize: '13px'
            }}>
              VOTE RECORDED
            </p>

            <p style={{ color: '#aaa', fontSize: '13px', margin: '20px 0' }}>
              {modalMessage}
            </p>

            <p style={{
              color: '#f5dca3',
              letterSpacing: '2px',
              fontSize: '11px',
              fontWeight: 800
            }}>
              ROUND {round?.number || '—'} · COUNTDOWN CONTINUES
            </p>

            <button
              className="knockout-back"
              onClick={() => {
                setSelected(null);
                setModalStatus('confirm');
                setModalMessage('');
              }}
            >
              BACK TO THE ARENA
            </button>
          </section>
        </div>
      )}
    </main>
  );
}
