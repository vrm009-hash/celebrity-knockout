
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

export default function App() {
  const [photos, setPhotos] = useState({});
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let active = true;

    async function loadPhotos() {
      try {
        const titles = celebrities.map(person => person.wiki).join('|');
        const url =
          'https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&piprop=thumbnail&pithumbsize=600&titles=' +
          encodeURIComponent(titles) +
          '&origin=*';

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
    return () => { active = false; };
  }, []);

  const filtered = celebrities.filter(person =>
    person.name.toLowerCase().includes(search.toLowerCase())
  );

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
          {filtered.map((person, index) => {
            const photo = photos[person.wiki.toLowerCase()];
            const isSelected = selected === person.name;

            return (
              <article
                className={`celebrity-card ${isSelected ? 'selected' : ''}`}
                key={person.name}
              >
                <div className="portrait">
                  {photo ? (
                    <img
                      src={photo}
                      alt={person.name}
                      loading="lazy"
                    />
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
                  <button
                    className="vote-out"
                    onClick={() =>
                      setSelected(isSelected ? null : person.name)
                    }
                  >
                    {isSelected ? '✓ SELECTED' : 'VOTE OUT'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {selected && (
          <div className="selection-notice">
            <div>
              <strong>{selected} selected</strong>
              <p>Your selection is ready. Voting is not connected yet.</p>
            </div>
            <button onClick={() => setSelected(null)}>CANCEL</button>
          </div>
        )}

        <p className="voting-note">
          Voting system coming next · One vote per browser every 24 hours
        </p>
      </section>

      <footer className="footer">
        <div className="footer-logo">CELEBRITY <b>KNOCKOUT</b></div>
        <p>GLOBAL FAME. ONE LAST SURVIVOR.</p>
        <span>© 2026 CELEBRITY KNOCKOUT</span>
      </footer>
    </main>
  );
}
