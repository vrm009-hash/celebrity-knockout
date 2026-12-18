
import React, { useState } from 'react';

const celebrities = [
  "Cristiano Ronaldo", "Lionel Messi", "Selena Gomez",
  "Taylor Swift", "Virat Kohli", "Kylie Jenner",
  "Ariana Grande", "Dwayne Johnson", "Justin Bieber",
  "Beyoncé", "Neymar Jr.", "Zendaya", "Kim Kardashian",
  "Kylian Mbappé", "Rihanna", "Billie Eilish",
  "LeBron James", "Shakira", "Lisa", "Jennie",
  "Rosé", "Jisoo", "MrBeast", "Khaby Lame",
  "David Beckham", "Dua Lipa", "Drake", "Snoop Dogg",
  "Jennifer Lopez", "Miley Cyrus", "Kendall Jenner",
  "Cardi B", "Alia Bhatt", "Priyanka Chopra Jonas",
  "Shraddha Kapoor", "Gal Gadot", "Chris Hemsworth",
  "Tom Holland", "Bad Bunny", "Karol G", "Mohamed Salah",
  "Lamine Yamal", "Stephen Curry", "IShowSpeed"
];

export default function App() {
  const [selected, setSelected] = useState(null);

  return (
    <main className="app">
      <header className="navbar">
        <div className="logo">CELEBRITY<span> KNOCKOUT</span></div>
        <div className="live">● GLOBAL SHOWDOWN</div>
      </header>

      <section className="hero">
        <p className="eyebrow">THE ULTIMATE CELEBRITY BATTLE</p>
        <h1>44 STARS.<br /><span>ONE SURVIVOR.</span></h1>
        <p className="subtitle">
          The world decides who stays and who gets eliminated.
        </p>
        <div className="hero-count">44 CELEBRITIES · 1 CHAMPION</div>
      </section>

      <section className="voting">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE COMPETITION</p>
            <h2>Who should be eliminated?</h2>
          </div>
          <span className="total">{celebrities.length} STARS</span>
        </div>

        <div className="celebrity-grid">
          {celebrities.map((name, index) => (
            <button
              className={`celebrity-card ${selected === name ? 'selected' : ''}`}
              key={name}
              onClick={() => setSelected(name)}
            >
              <span className="number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="avatar">
                {name.split(' ').map(word => word[0]).join('').slice(0, 2)}
              </span>
              <span className="celebrity-name">{name}</span>
              <span className="choice">
                {selected === name ? 'SELECTED' : 'SELECT'}
              </span>
            </button>
          ))}
        </div>

        <div className="vote-footer">
          <p>
            {selected
              ? `You selected ${selected}`
              : 'Select a celebrity you want eliminated.'}
          </p>
          <button className="vote-button" disabled={!selected}>
            CAST YOUR VOTE →
          </button>
          <small>One vote per browser every 24 hours.</small>
        </div>
      </section>

      <footer>
        CELEBRITY KNOCKOUT © 2026 · THE WORLD DECIDES
      </footer>
    </main>
  );
}
