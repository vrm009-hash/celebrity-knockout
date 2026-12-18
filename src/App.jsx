
import React, { useEffect, useMemo, useRef, useState } from 'react';

const celebrities = [
  { name: 'Cristiano Ronaldo', field: 'FOOTBALL', wiki: 'Cristiano Ronaldo' },
  { name: 'Lionel Messi', field: 'FOOTBALL', wiki: 'Lionel Messi' },
  { name: 'Selena Gomez', field: 'MUSIC & ACTING', wiki: 'Selena Gomez' },
  { name: 'Taylor Swift', field: 'MUSIC', wiki: 'Taylor Swift' },
  { name: 'Virat Kohli', field: 'CRICKET', wiki: 'Virat Kohli' },
  { name: 'Kylie Jenner', field: 'ENTREPRENEUR', wiki: 'Kylie Jenner' },
  { name: 'Ariana Grande', field: 'MUSIC', wiki: 'Ariana Grande' },
  { name: 'Dwayne Johnson', field: 'ACTING', wiki: 'Dwayne Johnson' },
  { name: 'Justin Bieber', field: 'MUSIC', wiki: 'Justin Bieber' },
  { name: 'Beyoncé', field: 'MUSIC', wiki: 'Beyoncé' },
  { name: 'Neymar Jr.', field: 'FOOTBALL', wiki: 'Neymar' },
  { name: 'Zendaya', field: 'ACTING', wiki: 'Zendaya' },
  { name: 'Kim Kardashian', field: 'ENTREPRENEUR', wiki: 'Kim Kardashian' },
  { name: 'Kylian Mbappé', field: 'FOOTBALL', wiki: 'Kylian Mbappé' },
  { name: 'Rihanna', field: 'MUSIC', wiki: 'Rihanna' },
  { name: 'Billie Eilish', field: 'MUSIC', wiki: 'Billie Eilish' },
  { name: 'LeBron James', field: 'BASKETBALL', wiki: 'LeBron James' },
  { name: 'Shakira', field: 'MUSIC', wiki: 'Shakira' },
  { name: 'Lisa', field: 'MUSIC', wiki: 'Lisa (rapper)' },
  { name: 'Jennie', field: 'MUSIC', wiki: 'Jennie (singer)' },
  { name: 'Rosé', field: 'MUSIC', wiki: 'Rosé (singer)' },
  { name: 'Jisoo', field: 'MUSIC & ACTING', wiki: 'Jisoo' },
  { name: 'MrBeast', field: 'CREATOR', wiki: 'MrBeast' },
  { name: 'Khaby Lame', field: 'CREATOR', wiki: 'Khaby Lame' },
  { name: 'David Beckham', field: 'FOOTBALL', wiki: 'David Beckham' },
  { name: 'Dua Lipa', field: 'MUSIC', wiki: 'Dua Lipa' },
  { name: 'Drake', field: 'MUSIC', wiki: 'Drake (musician)' },
  { name: 'Snoop Dogg', field: 'MUSIC', wiki: 'Snoop Dogg' },
  { name: 'Jennifer Lopez', field: 'MUSIC & ACTING', wiki: 'Jennifer Lopez' },
  { name: 'Miley Cyrus', field: 'MUSIC', wiki: 'Miley Cyrus' },
  { name: 'Kendall Jenner', field: 'MODEL', wiki: 'Kendall Jenner' },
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

const gold = '#e4c17b';

function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map(x => x[0]).join('').toUpperCase();
}

function countdown(target) {
  if (!target) return '--:--:--';
  const date = new Date(target.replace(' ', 'T') + 'Z');
  const seconds = Math.max(0, Math.floor((date.getTime() - Date.now()) / 1000));
  const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

export default function App() {
  const [photos, setPhotos] = useState({});
  const [round, setRound] = useState(null);
  const [championship, setChampionship] = useState(null);
  const [roundVotes, setRoundVotes] = useState({});
  const [lifetimeVotes, setLifetimeVotes] = useState({});
  const [contestantStatus, setContestantStatus] = useState({});
  const [eliminations, setEliminations] = useState([]);
  const [canVote, setCanVote] = useState(false);
  const [timeLeft, setTimeLeft] = useState('--:--:--');
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('active');
  const [modal, setModal] = useState('');
  const [modalMessage, setModalMessage] = useState('');
  const [voting, setVoting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [revealRound, setRevealRound] = useState(null);
  const revealedRoundId = useRef(null);

  const loadVoting = async () => {
    try {
      const response = await fetch('/api/vote', { cache: 'no-store' });
      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Could not load competition data.');

      const rv = {};
      (data.roundVotes || []).forEach(item => {
        rv[item.celebrity_id] = Number(item.votes || 0);
      });

      const lv = {};
      (data.votes || []).forEach(item => {
        lv[item.celebrity_id] = Number(item.votes || 0);
      });

      const statuses = {};
      (data.contestants || []).forEach(item => {
        statuses[item.name] = Number(item.eliminated) === 1;
      });

      setRound(data.round || null);
      setChampionship(data.championship || null);
      setRoundVotes(rv);
      setLifetimeVotes(lv);
      setContestantStatus(statuses);
      setEliminations(data.eliminations || []);
      setCanVote(Boolean(data.canVote));

      const completed = data.lastCompletedRound;
      if (
        completed?.id &&
        Array.isArray(completed.eliminations) &&
        completed.eliminations.length > 0
      ) {
        const id = String(completed.id);
        let seen = '';
        try {
          seen = localStorage.getItem('ck_seen_completed_round') || '';
        } catch {}

        if (seen !== id && revealedRoundId.current !== id) {
          revealedRoundId.current = id;
          try {
            localStorage.setItem('ck_seen_completed_round', id);
          } catch {}
          setRevealRound(completed);
        }
      }
    } catch (error) {
      console.error(error);
      setModalMessage(error.message || 'Unable to connect to the competition.');
      setModal('error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVoting();
    const poll = setInterval(loadVoting, 15000);
    return () => clearInterval(poll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(countdown(round?.endsAt));
    }, 1000);
    setTimeLeft(countdown(round?.endsAt));
    return () => clearInterval(timer);
  }, [round]);

  useEffect(() => {
    let cancelled = false;

    async function loadPhotos() {
      const results = {};
      await Promise.all(celebrities.map(async person => {
        try {
          const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(person.wiki)}`;
          const response = await fetch(url);
          if (!response.ok) return;
          const data = await response.json();
          const photo = data.thumbnail?.source || data.originalimage?.source;
          if (photo) results[person.name] = photo;
        } catch {}
      }));

      if (!cancelled) setPhotos(results);
    }

    loadPhotos();
    return () => { cancelled = true; };
  }, []);

  const activeCelebrities = useMemo(
    () => celebrities.filter(person => !contestantStatus[person.name]),
    [contestantStatus]
  );

  const eliminatedCelebrities = useMemo(
    () => celebrities.filter(person => contestantStatus[person.name]),
    [contestantStatus]
  );

  const visibleCelebrities = useMemo(() => {
    let list = tab === 'eliminated'
      ? eliminatedCelebrities
      : tab === 'all'
        ? celebrities
        : activeCelebrities;

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(person =>
        person.name.toLowerCase().includes(q) ||
        person.field.toLowerCase().includes(q)
      );
    }
    return list;
  }, [tab, search, activeCelebrities, eliminatedCelebrities]);

  const leaderboard = useMemo(
    () => [...activeCelebrities].sort(
      (a, b) => (roundVotes[b.name] || 0) - (roundVotes[a.name] || 0)
    ),
    [activeCelebrities, roundVotes]
  );

  const totalRoundVotes = Object.values(roundVotes).reduce((a, b) => a + b, 0);
  const totalLifetimeVotes = Object.values(lifetimeVotes).reduce((a, b) => a + b, 0);
  const highestVotes = Math.max(0, ...Object.values(roundVotes));
  const selectedPhoto = selected ? photos[selected.name] : null;

  const openConfirmation = person => {
    if (!canVote || contestantStatus[person.name]) return;
    setSelected(person);
    setModal('confirm');
  };

  const closeModal = () => {
    if (!voting) {
      setModal('');
      setSelected(null);
    }
  };

  const submitVote = async () => {
    if (!selected || voting) return;
    setVoting(true);

    try {
      const response = await fetch('/api/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ celebrity: selected.name })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Your vote could not be recorded.');

      setModalMessage(`Your vote against ${selected.name} has been recorded successfully.`);
      setModal('success');
      setCanVote(false);
      await loadVoting();
    } catch (error) {
      setModalMessage(error.message || 'Please try again.');
      setModal('error');
    } finally {
      setVoting(false);
    }
  };

  const closeReveal = () => setRevealRound(null);

  return (
    <main className="ck-app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap');

        *{box-sizing:border-box}
        body{margin:0;background:#080a0e;color:#f5f1e8;font-family:'DM Sans',sans-serif}
        button,input{font:inherit}
        button{cursor:pointer}
        .ck-app{min-height:100vh;background:radial-gradient(ellipse at 50% -15%,#292315 0%,#111218 38%,#080a0e 75%);color:#f5f1e8;padding-bottom:60px}
        .ck-wrap{width:min(1180px,94%);margin:auto}
        .ck-nav{height:72px;border-bottom:1px solid #ffffff12;display:flex;align-items:center;justify-content:space-between}
        .ck-brand{font-size:19px;font-weight:800;letter-spacing:2px;color:#f2d69a}
        .ck-brand span{color:#fff}
        .ck-live{font-size:10px;letter-spacing:2px;color:#d7bd82;border:1px solid #8e7545;padding:8px 12px;border-radius:30px}
        .ck-hero{text-align:center;padding:66px 12px 35px}
        .ck-kicker{font-size:10px;letter-spacing:4px;color:#d8b979;font-weight:700}
        .ck-hero h1{font-family:'Playfair Display',serif;font-size:clamp(42px,8vw,78px);line-height:1.02;margin:16px 0;color:#f5e8ca}
        .ck-hero p{color:#a8a5a0;font-size:14px;line-height:1.7;margin:12px auto;max-width:540px}
        .ck-gold{color:#e5c783}
        .ck-round{border:1px solid #78633d;background:linear-gradient(120deg,#171713,#211d14);border-radius:18px;padding:22px;margin:18px auto 26px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;text-align:center}
        .ck-stat-label{font-size:9px;letter-spacing:2px;color:#99958b}
        .ck-stat-value{font-size:25px;font-weight:800;color:#f2d99f;margin-top:8px}
        .ck-stat-sub{font-size:10px;color:#777;margin-top:5px}
        .ck-section{margin:36px auto}
        .ck-section-head{display:flex;justify-content:space-between;align-items:end;gap:15px;margin-bottom:17px}
        .ck-section h2{font-family:'Playfair Display',serif;font-size:27px;margin:0;color:#f0dfb9}
        .ck-muted{font-size:11px;color:#8f8c85;margin-top:7px}
        .ck-count{font-size:11px;color:#d6bd86;letter-spacing:1px}
        .ck-leaderboard{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
        .ck-leader{background:#12151b;border:1px solid #ffffff12;border-radius:12px;padding:12px;min-width:0}
        .ck-leader-top{display:flex;justify-content:space-between;color:#8d8a82;font-size:10px}
        .ck-leader-name{font-size:12px;font-weight:700;margin:10px 0 7px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .ck-meter{height:4px;background:#292a2c;border-radius:8px;overflow:hidden}
        .ck-meter span{display:block;height:100%;background:linear-gradient(90deg,#9d7840,#f1d596);border-radius:8px}
        .ck-controls{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:18px 0}
        .ck-tabs{display:flex;gap:6px;flex-wrap:wrap}
        .ck-tab{border:1px solid #ffffff1c;background:#11141a;color:#aaa;border-radius:30px;padding:9px 15px;font-size:11px}
        .ck-tab.active{background:#d6b777;color:#17140e;border-color:#d6b777;font-weight:800}
        .ck-search{margin-left:auto;min-width:180px;max-width:280px;flex:1;background:#11141a;border:1px solid #ffffff20;color:white;padding:11px 14px;border-radius:30px;outline:none;font-size:12px}
        .ck-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
        .ck-card{position:relative;background:linear-gradient(155deg,#191c22,#101217);border:1px solid #ffffff17;border-radius:15px;overflow:hidden;transition:.2s}
        .ck-card:hover{transform:translateY(-3px);border-color:#b9985d}
        .ck-photo{width:100%;height:205px;object-fit:cover;object-position:center 25%;display:block;background:#24252a}
        .ck-placeholder{height:205px;display:flex;align-items:center;justify-content:center;font-size:38px;font-weight:800;color:#d9bd82;background:radial-gradient(circle,#373023,#16171b)}
        .ck-card-body{padding:13px}
        .ck-field{font-size:8px;letter-spacing:2px;color:#b99c62}
        .ck-name{font-size:14px;font-weight:800;margin:7px 0 10px;min-height:34px}
        .ck-votes{display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#8e8c87;margin-bottom:11px}
        .ck-votes strong{color:#e4c783;font-size:13px}
        .ck-vote-btn{width:100%;border:1px solid #d1ad6c;background:linear-gradient(100deg,#d4b16e,#f0d69a);color:#17130b;border-radius:7px;padding:10px 6px;font-size:10px;font-weight:900;letter-spacing:1px}
        .ck-vote-btn:disabled{opacity:.35;cursor:not-allowed}
        .ck-eliminated{position:absolute;inset:0;background:#08090caa;display:flex;align-items:center;justify-content:center;color:#ff7777;font-size:13px;font-weight:900;letter-spacing:3px;transform:rotate(-12deg);pointer-events:none}
        .ck-grave{border:1px solid #ffffff15;border-radius:14px;padding:17px;background:#111319}
        .ck-grave-list{display:flex;flex-wrap:wrap;gap:8px}
        .ck-grave-person{font-size:11px;color:#b5aaa0;background:#252126;padding:8px 11px;border-radius:30px}
        .ck-footer{text-align:center;color:#62616a;font-size:10px;letter-spacing:1px;padding:40px 10px 10px}
        .ck-overlay{position:fixed;inset:0;z-index:1000;background:#050609ed;backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:center;padding:18px;overflow:auto}
        .ck-modal{width:min(440px,100%);background:linear-gradient(150deg,#202127,#101116);border:1px solid #b89a61;border-radius:18px;padding:25px;text-align:center;box-shadow:0 25px 100px #000b}
        .ck-modal h2{font-family:'Playfair Display',serif;color:#f0d9a6;font-size:29px;margin:10px 0}
        .ck-modal p{color:#aaa;font-size:13px;line-height:1.7}
        .ck-modal-photo{width:110px;height:110px;border-radius:50%;object-fit:cover;border:3px solid #c8a96b;margin:12px auto}
        .ck-modal-actions{display:flex;gap:9px;margin-top:20px}
        .ck-action{flex:1;padding:13px 9px;border-radius:8px;border:1px solid #ffffff24;background:#27282d;color:#ddd;font-size:10px;font-weight:800;letter-spacing:1px}
        .ck-action.primary{background:linear-gradient(100deg,#c5a15e,#f1d99e);color:#17130c;border:0}
        .ck-reveal-overlay{background:radial-gradient(ellipse at center,#38291a 0%,#111016 48%,#030407 100%)}
        .ck-reveal{width:min(600px,100%);text-align:center;position:relative;padding:25px 12px;animation:ckRise .7s ease both}
        .ck-reveal-kicker{color:#e7c987;letter-spacing:5px;font-size:10px;font-weight:800}
        .ck-reveal h1{font-family:'Playfair Display',serif;font-size:clamp(38px,8vw,65px);line-height:1.02;color:#f6e5c1;margin:17px 0}
        .ck-reveal-sub{color:#b9aaa0;font-size:12px;letter-spacing:2px}
        .ck-fallen{display:flex;justify-content:center;flex-wrap:wrap;gap:18px;margin:30px auto}
        .ck-fallen-card{width:170px;background:#17171c;border:1px solid #9a3939;border-radius:13px;padding:12px;box-shadow:0 0 35px #a52d2d25}
        .ck-fallen-card img,.ck-fallen-placeholder{width:100%;height:155px;object-fit:cover;border-radius:8px;background:#292329}
        .ck-fallen-placeholder{display:flex;align-items:center;justify-content:center;font-size:30px;color:#d5b978}
        .ck-fallen-label{font-size:9px;letter-spacing:3px;color:#f07979;margin:12px 0 6px}
        .ck-fallen-name{font-size:14px;font-weight:800;color:#f1e5d1}
        .ck-reveal-note{font-size:12px;color:#c4b7a7;line-height:1.7;margin:16px auto 24px}
        @keyframes ckRise{from{opacity:0;transform:translateY(25px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
        @media(max-width:800px){.ck-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.ck-leaderboard{grid-template-columns:repeat(3,minmax(0,1fr))}.ck-photo,.ck-placeholder{height:180px}}
        @media(max-width:560px){.ck-hero{padding-top:48px}.ck-round{padding:15px 7px;gap:5px}.ck-stat-value{font-size:19px}.ck-stat-label{font-size:8px;letter-spacing:1px}.ck-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ck-photo,.ck-placeholder{height:165px}.ck-card-body{padding:10px}.ck-name{font-size:12px}.ck-leaderboard{grid-template-columns:repeat(2,minmax(0,1fr))}.ck-section h2{font-size:23px}.ck-search{max-width:none;min-width:100%;margin-left:0}}
      `}</style>

      <div className="ck-wrap">
        <nav className="ck-nav">
          <div className="ck-brand">CELEBRITY <span>KNOCKOUT</span></div>
          <div className="ck-live">● GLOBAL ARENA</div>
        </nav>

        <header className="ck-hero">
          <div className="ck-kicker">THE WORLD'S BIGGEST CELEBRITY SHOWDOWN</div>
          <h1>ONLY ONE<br /><span className="ck-gold">WILL REMAIN.</span></h1>
          <p>44 global icons enter the arena. Every round brings a new verdict. Cast your vote and decide who falls next.</p>
        </header>

        <section className="ck-round">
          <div>
            <div className="ck-stat-label">CURRENT ROUND</div>
            <div className="ck-stat-value">{round?.number ? `ROUND ${round.number}` : '—'}</div>
            <div className="ck-stat-sub">{championship?.status === 'completed' ? 'CHAMPIONSHIP COMPLETE' : '12-HOUR ELIMINATION CYCLE'}</div>
          </div>
          <div>
            <div className="ck-stat-label">TIME REMAINING</div>
            <div className="ck-stat-value">{timeLeft}</div>
            <div className="ck-stat-sub">UNTIL THE NEXT VERDICT</div>
          </div>
          <div>
            <div className="ck-stat-label">STILL IN THE GAME</div>
            <div className="ck-stat-value">{activeCelebrities.length}<span style={{fontSize:13,color:'#999'}}> / 44</span></div>
            <div className="ck-stat-sub">{eliminatedCelebrities.length} ELIMINATED</div>
          </div>
        </section>

        <section className="ck-section">
          <div className="ck-section-head">
            <div>
              <h2>THE GLOBAL COUNT</h2>
              <div className="ck-muted">Live voting activity in the current round</div>
            </div>
            <div className="ck-count">{totalRoundVotes.toLocaleString()} ROUND VOTES</div>
          </div>
          <div className="ck-round" style={{marginTop:0}}>
            <div>
              <div className="ck-stat-label">ROUND VOTES</div>
         <div className="ck-stat-value">{totalRoundVotes.toLocaleString()}</div>
            </div>
            <div>
              <div className="ck-stat-label">LIFETIME VOTES</div>
              <div className="ck-stat-value">{totalLifetimeVotes.toLocaleString()}</div>
            </div>
            <div>
              <div className="ck-stat-label">ELIMINATED</div>
              <div className="ck-stat-value">{eliminatedCelebrities.length}</div>
            </div>
          </div>
        </section>

        <section className="ck-section">
          <div className="ck-section-head">
            <div>
              <h2>THE PRESSURE BOARD</h2>
              <div className="ck-muted">Current round vote leaders among active contestants</div>
            </div>
          </div>
          <div className="ck-leaderboard">
            {leaderboard.slice(0, 10).map((person, index) => {
              const count = roundVotes[person.name] || 0;
      return (
                <div className="ck-leader" key={person.name}>
                  <div className="ck-leader-top"><span>#{index + 1}</span><span>{count} votes</span></div>
                  <div className="ck-leader-name">{person.name}</div>
                  <div className="ck-meter"><span style={{width: `${highestVotes ? count / highestVotes * 100 : 0}%`}} /></div>
                </div>
              );
            })}
          </div>
        </section>
        <section className="ck-section">
          <div className="ck-section-head">
            <div>
              <h2>THE ARENA</h2>
              <div className="ck-muted">Choose the celebrity you want eliminated.</div>
            </div>
            <div className="ck-count">{activeCelebrities.length} ACTIVE</div>
          </div>
          <div className="ck-controls">
            <div className="ck-tabs">
              <button className={`ck-tab ${tab === 'active' ? 'active' : ''}`} onClick={() => setTab('active')}>IN GAME ({activeCelebrities.length})</button>
              <button className={`ck-tab ${tab === 'eliminated' ? 'active' : ''}`} onClick={() => setTab('eliminated')}>ELIMINATED ({eliminatedCelebrities.length})</button>
              <button className={`ck-tab ${tab === 'all' ? 'active' : ''}`} onClick={() => setTab('all')}>ALL 44</button>
            </div>
            <input className="ck-search"
              placeholder="Search celebrities..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          {!canVote && tab !== 'eliminated' && (
            <div style={{background:'#211d15',border:'1px solid #806a42',borderRadius:10,padding:13,marginBottom:16,fontSize:12,color:'#e1c88f',textAlign:'center'}}>
              {loading ? 'CONNECTING TO THE ARENA…' : 'YOUR VOTE FOR THIS ROUND HAS BEEN USED. THE NEXT VOTE OPENS WITH THE NEXT ROUND.'}
            </div>
          )}

          <div className="ck-grid">
            {visibleCelebrities.map(person => {
              const eliminated = Boolean(contestantStatus[person.name]);
              return (
                <article className="ck-card" key={person.name}>
                  {photos[person.name]
                    ? <img className="ck-photo" src={photos[person.name]} alt={person.name} loading="lazy" />
                    : <div className="ck-placeholder">{initials(person.name)}</div>}
                  <div className="ck-card-body">
                    <div className="ck-field">{person.field}</div>
                    <div className="ck-name">{person.name}</div>
                    <div className="ck-votes">
                      <span>ROUND VOTES</span>
                      <strong>{roundVotes[person.name] || 0}</strong>
                    </div>
                    <button
                      className="ck-vote-btn"
                      disabled={eliminated || !canVote || tab === 'eliminated'}
                      onClick={() => openConfirmation(person)}
                    >
                      {eliminated ? 'ELIMINATED' : 'VOTE OUT'}
                    </button>
                  </div>
                  {eliminated && <div className="ck-eliminated">ELIMINATED</div>}
                </article>
              );
            })}
          </div>
          {visibleCelebrities.length === 0 && <p className="ck-muted">No celebrities match your search.</p>}
        </section>
<section className="ck-section">
          <div className="ck-section-head">
            <div>
              <h2>THE GRAVEYARD</h2>
              <div className="ck-muted">Those who have fallen in the competition</div>
            </div>
            <div className="ck-count">{eliminatedCelebrities.length} FALLEN</div>
          </div>
          <div className="ck-grave">
            {eliminatedCelebrities.length === 0
              ? <div className="ck-muted">No contestants have been eliminated yet. The first verdict is approaching.</div>
              : <div className="ck-grave-list">
                  {eliminatedCelebrities.map(person => (
                    <span className="ck-grave-person" key={person.name}>✕ {person.name}</span>
                  ))}
                </div>}
          </div>
        </section>

        <footer className="ck-footer">
          CELEBRITY KNOCKOUT · THE WORLD DECIDES · ONE CHAMPION
        </footer>
      </div>

      {modal && (
        <div className="ck-overlay" onClick={closeModal}>
          <div className="ck-modal" onClick={e => e.stopPropagation()}>
            {modal === 'confirm' && (
              <>
                <div className="ck-kicker">YOUR DECISION</div>
                <h2>CONFIRM YOUR VOTE</h2>
                {selectedPhoto
                  ? <img className="ck-modal-photo" src={selectedPhoto} alt={selected?.name} />
                  : <div className="ck-placeholder" style={{width:110,height:110,borderRadius:'50%',margin:'12px auto'}}>{selected ? initials(selected.name) : ''}</div>}
                <p style={{color:'#f0d9a6',fontWeight:800,fontSize:18}}>{selected?.name}</p>
                <p>Your vote will count against this celebrity in the current round. You cannot change your vote after it is submitted.</p>
                <div className="ck-modal-actions">
                  <button className="ck-action" onClick={closeModal} disabled={voting}>CANCEL</button>
                  <button className="ck-action primary" onClick={submitVote} disabled={voting}>{voting ? 'SUBMITTING…' : 'CONFIRM VOTE'}</button>
                </div>
              </>
          )}

            {modal === 'success' && (
              <>
                <div style={{fontSize:38,color:'#d9bd82'}}>✓</div>
                <div className="ck-kicker">VOTE RECORDED</div>
                <h2>DECISION LOCKED.</h2>
                <p>{modalMessage}</p>
                <button className="ck-action primary" style={{width:'100%',marginTop:14}} onClick={() => {setModal('');setSelected(null);}}>BACK TO THE ARENA</button>
              </>
            )}

            {modal === 'error' && (
              <>
                <div style={{fontSize:34,color:'#e78b7d'}}>!</div>
                <div className="ck-kicker">ARENA NOTICE</div>
                <h2>UNABLE TO PROCEED</h2>
                <p>{modalMessage}</p>
                <button className="ck-action primary" style={{width:'100%',marginTop:14}} onClick={() => {setModal('');setSelected(null);loadVoting();}}>CLOSE</button>
              </>
            )}
          </div>
        </div>
      )}
 {revealRound && (
        <div className="ck-overlay ck-reveal-overlay">
          <div className="ck-reveal">
            <div className="ck-reveal-kicker">THE GLOBAL VERDICT · ROUND {revealRound.number}</div>
            <h1>THE PEOPLE<br /><span className="ck-gold">HAVE SPOKEN.</span></h1>
            <div className="ck-reveal-sub">
              {revealRound.eliminations.length > 1
                ? 'A DEADLOCK. EVERY CONTESTANT TIED FOR THE HIGHEST VOTE IS ELIMINATED.'
                : 'THE HIGHEST VOTE HAS DECIDED WHO LEAVES THE ARENA.'}
            </div>

            <div className="ck-fallen">
              {revealRound.eliminations.map(item => {
                const person = celebrities.find(p => p.name === item.celebrity_id);
                const photo = person ? photos[person.name] : null;
                return (
                  <div className="ck-fallen-card" key={item.celebrity_id}>
                    {photo
                      ? <img src={photo} alt={item.celebrity_id} />
                      : <div className="ck-fallen-placeholder">{initials(item.celebrity_id)}</div>}
                    <div className="ck-fallen-label">ELIMINATED</div>
                    <div className="ck-fallen-name">{item.celebrity_id}</div>
                    <div style={{fontSize:11,color:'#b9a58b',marginTop:7}}>{item.vote_count} votes</div>
                  </div>
                );
              })}
            </div>

            <div className="ck-reveal-note">
              The arena moves forward. The remaining contestants return for the next round.
            </div>
            <button className="ck-action primary" style={{width:'min(320px,100%)'}} onClick={closeReveal}>
              ENTER THE NEXT ROUND
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
