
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
  const [canVote, setCanVote] = useState(false);
  const [voteReady, setVoteReady] = useState(false);
  const [voting, setVoting] = useState(false);
  const [notice, setNotice] = useState('');
  const [modalStatus, setModalStatus] = useState('confirm');
  const [modalMessage, setModalMessage] = useState('');

  async function loadVoting() {
    try {
      const response = await fetch('/api/vote', {
        cache: 'no-store'
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Voting unavailable');
      }

      const totals = {};

      (data.votes || []).forEach(item => {
        totals[item.celebrity_id] = Number(item.votes);
      });

      // Support the current round vote format as well.
      (data.roundVotes || []).forEach(item => {
        if (item.celebrity_id && totals[item.celebrity_id] === undefined) {
          totals[item.celebrity_id] = Number(item.votes || 0);
        }
      });

      setVotes(totals);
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

  const filtered = celebrities.filter(person =>
    person.name.toLowerCase().includes(search.toLowerCase())
  );

  const selectedPerson = celebrities.find(person => person.name === selected);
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

      // Ask the backend for the real current vote totals and eligibility.
      // Do not calculate a local 24-hour or 12-hour cooldown.
      await loadVoting();
    } catch (error) {
      setModalStatus('error');
      setModalMessage(error.message);
    } finally {
      setVoting(false);
    }
  }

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
            <strong>44</strong>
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
                    {(votes[person.name] || 0).toLocaleString()} votes
                  </p>
                  <button
                    type="button"
                    className="vote-out"
                    disabled={!voteReady || !canVote || voting}
                    onClick={() => openConfirmation(person.name)}
                  >
                    VOTE OUT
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

      <footer className="footer">
        <div className="footer-logo">CELEBRITY <b>KNOCKOUT</b></div>
        <p>GLOBAL FAME. ONE LAST SURVIVOR.</p>
        <span>© 2026 CELEBRITY KNOCKOUT</span>
      </footer>

      {selected && (
        <div
          style={modalStyles.overlay}
          role="presentation"
        >
          <section
            style={modalStyles.panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="vote-modal-title"
          >
            <p style={modalStyles.eyebrow}>
              {modalStatus === 'success' ? 'VOTE CONFIRMED' : 'YOUR DECISION'}
            </p>

            <h2 id="vote-modal-title" style={modalStyles.heading}>
              {modalStatus === 'success'
                ? 'VOTE RECORDED'
                : modalStatus === 'error'
                  ? 'VOTE NOT COMPLETED'
                  : 'CONFIRM ELIMINATION'}
            </h2>

            <p style={modalStyles.description}>
              {modalStatus === 'success'
                ? 'Your decision has been added to the global vote.'
                : modalStatus === 'error'
                  ? 'Something went wrong while recording your vote.'
                  : 'Are you sure you want to vote this celebrity out?'}
            </p>

            {selectedPhoto ? (
              <img
                src={selectedPhoto}
                alt={selected}
                style={modalStyles.photo}
              />
            ) : (
              <div style={modalStyles.placeholder}>
                {initials(selected)}
              </div>
            )}

            <div style={modalStyles.name}>{selected}</div>

            {modalStatus === 'loading' && (
              <div style={modalStyles.message}>
                <span>⏳ </span>{modalMessage}
              </div>
            )}

            {(modalStatus === 'success' || modalStatus === 'error') && (
              <div style={modalStyles.message} role="status">
                {modalStatus === 'success' ? '✓ ' : '⚠ '}
                {modalMessage}
              </div>
            )}

            {modalStatus === 'confirm' && (
              <>
                <button
                  type="button"
                  style={modalStyles.confirm}
                  onClick={submitVote}
                  disabled={voting}
                >
                  CONFIRM VOTE
                </button>
                <button
                  type="button"
                  style={modalStyles.cancel}
                  onClick={closeConfirmation}
                >
                  CANCEL
                </button>
              </>
            )}

            {modalStatus === 'error' && (
              <>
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

            {modalStatus === 'success' && (
              <button
                type="button"
                style={modalStyles.confirm}
                onClick={closeConfirmation}
              >
                DONE
              </button>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
