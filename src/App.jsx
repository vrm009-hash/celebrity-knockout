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

function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map(x => x[0]).join('').toUpperCase();
}

function getCountdown(target) {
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
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [roundVotes, setRoundVotes] = useState({});
  const [votes, setVotes] = useState({});
  const [contestantStatus, setContestantStatus] = useState({});
  const [eliminations, setEliminations] = useState([]);
  const [round, setRound] = useState(null);
  const [championship, setChampionship] = useState(null);
  const [timeLeft, setTimeLeft] = useState('--:--:--');
  const [tab, setTab] = useState('active');
  const [canVote, setCanVote] = useState(false);
  const [voting, setVoting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState('');
  const [modalMessage, setModalMessage] = useState('');
  const [revealRound, setRevealRound] = useState(null);
  const revealedRoundId = useRef(null);

  const loadVoting = async () => {
    try {
      const response = await fetch('/api/vote', { cache: 'no-store' });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Could not load competition data.');
      }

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
      setVotes(lv);
      setContestantStatus(statuses);
      setEliminations(data.eliminations || []);
      setCanVote(Boolean(data.canVote));

      const completed = data.lastCompletedRound;
      if (completed?.id && Array.isArray(completed.eliminations) && completed.eliminations.length) {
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
      setModalMessage(error.message || 'Unable to connect to the arena.');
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
      setTimeLeft(getCountdown(round?.endsAt));
    }, 1000);

    setTimeLeft(getCountdown(round?.endsAt));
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
  const totalLifetimeVotes = Object.values(votes).reduce((a, b) => a + b, 0);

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

        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=Playfair+Display:wght@600;700;800;900&display=swap');

        *{box-sizing:border-box}
        html{scroll-behavior:smooth}
        body{margin:0;background:#08090c;color:#f4ead8;font-family:'DM Sans',sans-serif}
        button,input{font:inherit}
        button{cursor:pointer}
        .ck-app{min-height:100vh;background:#08090c;color:#f4ead8;overflow:hidden}
        .ck-wrap{width:min(1240px,94%);margin:auto}
        .ck-content{max-width:1240px;margin:auto;padding:0 24px}
        .ck-topline{height:4px;background:linear-gradient(90deg,#78131d,#d4a94e,#fff0bd,#c51e2c,#78131d)}
        .ck-nav{height:78px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ffffff18}
        .ck-brand{font-size:19px;letter-spacing:2.5px;font-weight:900;color:#f6eddd}
        .ck-brand span{color:#d8ad60}
        .ck-nav-tag{font-size:9px;letter-spacing:2.5px;color:#b5a58c}
        .ck-live{font-size:9px;letter-spacing:2px;color:#f1d69b;border:1px solid #c69a4a66;padding:9px 13px;border-radius:30px;background:#c69a4a0d}
        .ck-live i{display:inline-block;width:6px;height:6px;border-radius:50%;background:#e7353d;margin-right:7px;box-shadow:0 0 9px #ed2638}
        .ck-hero{position:relative;min-height:490px;display:grid;grid-template-columns:1.08fr .92fr;gap:30px;align-items:center;padding:60px 5%;overflow:hidden;background:radial-gradient(ellipse at 78% 50%,#4b241d 0%,#201313 32%,#0b0b0e 72%)}
        .ck-hero:before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#08090c 0%,#08090cbb 48%,transparent 100%);pointer-events:none}
        .ck-hero:after{content:'';position:absolute;width:500px;height:500px;border:1px solid #d4a94e2a;border-radius:50%;right:0;top:50%;transform:translate(15%,-50%);box-shadow:0 0 0 35px #d4a94e08,0 0 0 75px #d4a94e06}
        .ck-hero-copy{position:relative;z-index:2}
        .ck-kicker{font-size:10px;letter-spacing:4px;font-weight:900;color:#d7b36d}
        .ck-headline{font-family:'Playfair Display',serif;font-size:clamp(48px,7vw,88px);line-height:.96;margin:20px 0;color:#f8f0e3;letter-spacing:-2.5px}
        .ck-headline span{color:#d8ad60}
        .ck-headline em{font-style:normal;color:#c52a35}
        .ck-subtitle{max-width:480px;color:#b7aa98;font-size:14px;line-height:1.9}
        .ck-hero-cta{display:inline-flex;margin-top:20px;padding:15px 24px;background:linear-gradient(110deg,#a51b29,#d32b38);color:#fff5e6;text-decoration:none;border-radius:3px;font-size:10px;letter-spacing:2px;font-weight:900;box-shadow:0 8px 25px #b41e2d45}
        .ck-hero-art{position:relative;z-index:2;display:flex;align-items:center;justify-content:center;min-height:340px}
        .ck-orbit{position:absolute;width:315px;height:315px;border:1px solid #d7b36d66;border-radius:50%;box-shadow:0 0 0 18px #d7b36d0b,0 0 0 50px #d7b36d07}
        .ck-orbit:after{content:'';position:absolute;inset:22px;border:1px dashed #d7b36d66;border-radius:50%;animation:ck-spin 35s linear infinite}
        .ck-hero-medal{width:205px;height:205px;border-radius:50%;background:radial-gradient(circle at 35% 28%,#fff1c6,#d7b36d 48%,#80521e 78%,#f1d28b);display:flex;align-items:center;justify-content:center;box-shadow:0 20px 65px #000b,inset 0 0 0 8px #f5e4b8,inset 0 0 0 11px #8d622b;transform:rotate(-8deg)}
        .ck-medal-inner{width:155px;height:155px;border:1px solid #815a27;border-radius:50%;display:flex;align-items:center;justify-content:center;text-align:center;color:#70491e;font-family:'Playfair Display',serif;font-size:27px;font-weight:900;line-height:1.05}
        .ck-medal-inner span{display:block;font-family:'DM Sans',sans-serif;font-size:8px;letter-spacing:3px;margin-top:8px}
        .ck-floating{position:absolute;background:#171313;border:1px solid #c69a4a88;box-shadow:0 12px 25px #0008;padding:12px 15px;font-size:9px;letter-spacing:2px;color:#f0d394;font-weight:900}
        .ck-floating.one{top:22px;right:0;transform:rotate(5deg)}
        .ck-floating.two{bottom:22px;left:0;transform:rotate(-5deg);color:#e5a1a1;border-color:#b42b3980}
        .ck-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:22px 0 35px}
        .ck-stat{background:linear-gradient(145deg,#17171a,#101013);border:1px solid #ffffff16;padding:18px 15px;border-radius:5px;text-align:center}
        .ck-stat strong{display:block;font-family:'Playfair Display',serif;font-size:28px;color:#e2bd77}
        .ck-stat span{display:block;margin-top:5px;color:#a89a85;font-size:9px;letter-spacing:1.5px;font-weight:800}
        .ck-round{display:flex;align-items:center;justify-content:space-between;gap:20px;background:linear-gradient(105deg,#65141d,#a51e2d 62%,#351017);color:#fff4df;padding:22px 26px;border:1px solid #e2b76a55;box-shadow:0 12px 32px #0008}
        .ck-round small{display:block;font-size:9px;letter-spacing:3px;color:#f0cf8c}
        .ck-round strong{display:block;font-family:'Playfair Display',serif;font-size:26px;margin-top:5px}
        .ck-clock{font-family:monospace;font-size:25px;font-weight:900;letter-spacing:2px;white-space:nowrap;color:#fff0cb}
        .ck-section{margin-top:52px}
        .ck-section-head{display:flex;justify-content:space-between;align-items:end;gap:15px;margin-bottom:19px}
        .ck-eyebrow{font-size:9px;color:#d5ae65;font-weight:900;letter-spacing:3px}
        .ck-section-title{font-family:'Playfair Display',serif;font-size:32px;color:#f4ead8;margin:6px 0 0}
        .ck-muted{font-size:11px;color:#a99a85}
        .ck-leaderboard{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
        .ck-leader{display:flex;align-items:center;gap:12px;background:#141417;border:1px solid #ffffff18;padding:15px;border-radius:5px}
        .ck-rank{font-family:'Playfair Display',serif;color:#d9b36c;font-size:25px}
        .ck-leader strong{display:block;font-size:12px;color:#f3e8d5}
        .ck-leader small{font-size:10px;color:#aa9a83}
        .ck-arena-banner{margin-top:45px;background:linear-gradient(105deg,#211518,#35141b 55%,#171013);border:1px solid #b98b4b66;color:#f5e8d0;padding:25px;border-radius:5px;display:flex;justify-content:space-between;align-items:center;gap:15px}
        .ck-arena-banner strong{font-family:'Playfair Display',serif;font-size:25px}
        .ck-arena-banner span{font-size:10px;letter-spacing:2px;color:#d8b879}
        .ck-controls{display:flex;gap:10px;flex-wrap:wrap;margin:20px 0}
        .ck-search{flex:1;min-width:180px;padding:13px 15px;border:1px solid #ffffff25;background:#141417;border-radius:4px;font-size:13px;outline:none;color:#f3e8d5}
        .ck-search:focus{border-color:#c59a4c}
        .ck-tab{padding:12px 17px;border:1px solid #ffffff25;background:#141417;color:#b7a58d;font-size:10px;font-weight:900;letter-spacing:1px;border-radius:4px;cursor:pointer}
        .ck-tab.active{background:#a51d2c;color:#fff4df;border-color:#c53b46;box-shadow:0 5px 15px #9c182b45}
        .ck-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
        .ck-card{background:linear-gradient(160deg,#19191c,#101013);border:1px solid #ffffff1c;border-radius:5px;overflow:hidden;position:relative;box-shadow:0 8px 25px #0005;transition:transform .25s,box-shadow .25s,border-color .25s}
        .ck-card:hover{transform:translateY(-5px);border-color:#c69a4a;box-shadow:0 15px 35px #0009,0 0 20px #c69a4a12}
        .ck-photo-wrap{height:220px;background:linear-gradient(145deg,#30251b,#141316);position:relative;overflow:hidden}
        .ck-photo{width:100%;height:100%;object-fit:cover;object-position:center 25%;display:block;transition:transform .4s}
        .ck-card:hover .ck-photo{transform:scale(1.045)}
        .ck-photo-fallback{height:100%;display:grid;place-items:center;font-family:'Playfair Display',serif;font-size:45px;color:#d7b36d;background:radial-gradient(circle,#49321e,#171316 72%)}
        .ck-card-rank{position:absolute;top:10px;left:10px;background:#171316eF;border:1px solid #d2aa5d;color:#e9cb8d;padding:6px 9px;font-size:9px;font-weight:900;letter-spacing:1px}
        .ck-card-info{padding:15px}
        .ck-card-field{font-size:9px;color:#d0a95e;letter-spacing:1.5px;font-weight:900}
        .ck-card-name{font-family:'Playfair Display',serif;font-size:18px;color:#f2e7d6;margin:7px 0 12px;min-height:42px}
        .ck-card-votes{display:flex;justify-content:space-between;border-top:1px solid #ffffff18;padding-top:11px;font-size:10px;color:#a99a85}
        .ck-card-votes strong{color:#e5bd73;font-size:13px}
        .ck-vote-btn{width:100%;border:0;background:linear-gradient(100deg,#941725,#c32938);color:#fff5e6;padding:13px 8px;margin-top:13px;font-size:10px;font-weight:900;letter-spacing:1.5px;cursor:pointer;border-radius:3px;box-shadow:0 5px 14px #a51d2d30;transition:.2s}
        .ck-vote-btn:hover:not(:disabled){filter:brightness(1.2);transform:translateY(-2px)}
        .ck-vote-btn:disabled{background:#373338;color:#827a75;cursor:not-allowed;box-shadow:none}
        .ck-grave{background:#171417;border:1px solid #ffffff1c;border-radius:4px;padding:15px;display:flex;justify-content:space-between;align-items:center;gap:10px}
        .ck-grave strong{font-family:'Playfair Display',serif;color:#d9c4a3;font-size:15px}
        .ck-grave span{font-size:9px;color:#d45b61;letter-spacing:1px}
        .ck-empty{grid-column:1/-1;text-align:center;padding:45px 10px;color:#a99a85;background:#141417;border:1px dashed #ffffff30}
        .ck-footer{background:#0c0b0d;border-top:1px solid #d1a75b55;color:#cbb58e;text-align:center;font-size:10px;letter-spacing:2px;padding:30px 10px;margin-top:60px}
        @keyframes ck-spin{to{transform:rotate(360deg)}}

      `}</style>

      <div className="ck-topline" />
      <div className="ck-content">
        <nav className="ck-nav">
          <div className="ck-brand">CELEBRITY <span>KNOCKOUT</span></div>
          <div className="ck-nav-right">
            <div className="ck-live"><i /> LIVE ARENA</div>
            <div className="ck-nav-tag">THE GLOBAL ELIMINATION ARENA</div>
          </div>
        </nav>

        <section className="ck-hero">
          <div className="ck-hero-copy">
            <div className="ck-kicker">44 ICONS. ONE SURVIVOR.</div>
            <h1 className="ck-headline">FAME IS<br />FRAGILE.<br /><span>ONLY ONE</span><br /><em>REMAINS.</em></h1>
            <p className="ck-subtitle">
              The world's biggest names enter the arena. Every round, the global audience decides who stays and who falls. Only one will survive.
            </p>
            <a className="ck-hero-cta" href="#arena">ENTER THE ARENA&nbsp; ↗</a>
          </div>

          <div className="ck-hero-art">
            <div className="ck-orbit" />
            <div className="ck-hero-medal">
              <div className="ck-medal-inner">
                CK
                <span>THE LAST ICON</span>
              </div>
            </div>
            <div className="ck-floating one">THE WORLD DECIDES</div>
            <div className="ck-floating two">44 ENTER · 1 REMAINS</div>
          </div>
        </section>

        <section className="ck-stats">
          <div className="ck-stat">
            <strong>{activeCelebrities.length}</strong>
            <span>STILL IN THE ARENA</span>
          </div>
          <div className="ck-stat">
            <strong>{eliminatedCelebrities.length}</strong>
            <span>ELIMINATED</span>
          </div>
          <div className="ck-stat">
            <strong>{totalRoundVotes.toLocaleString()}</strong>
            <span>ROUND VOTES</span>
          </div>
          <div className="ck-stat">
            <strong>{totalLifetimeVotes.toLocaleString()}</strong>
            <span>ALL-TIME VOTES</span>
          </div>
        </section>

        <section className="ck-round">
          <div>
            <small>LIVE CHAMPIONSHIP</small>
            <strong>ROUND {round?.round_number || 1}</strong>
            <small style={{marginTop:7}}>THE NEXT ELIMINATION IS APPROACHING</small>
          </div>
          <div style={{textAlign:'right'}}>
            <small>TIME REMAINING</small>
            <div className="ck-clock">{timeLeft}</div>
          </div>
        </section>

        <section className="ck-section">
          <div className="ck-section-head">
            <div>
              <div className="ck-eyebrow">THE CURRENT BATTLE</div>
              <h2 className="ck-section-title">Round Leaderboard</h2>
            </div>
            <div className="ck-muted">Highest votes face elimination</div>
          </div>

          <div className="ck-leaderboard">
            {leaderboard.slice(0,3).map((person,index)=>(
              <div className="ck-leader" key={person.name}>
                <div className="ck-rank">0{index+1}</div>
                <div>
                  <strong>{person.name}</strong>
                  <small>{(roundVotes[person.name]||0).toLocaleString()} elimination votes</small>
                </div>
              </div>
            ))}
            {leaderboard.length===0 && (
              <div className="ck-empty">The arena is waiting for its first votes.</div>
            )}
          </div>
        </section>

        <div className="ck-arena-banner" id="arena">
          <div>
            <strong>ENTER THE ARENA</strong>
            <div style={{marginTop:7}}>
              <span>YOUR VOTE DECIDES WHO FALLS NEXT.</span>
            </div>
          </div>
          <span>44 → 1</span>
        </div>

        <section className="ck-section">
          <div className="ck-section-head">
            <div>
              <div className="ck-eyebrow">THE CONTESTANTS</div>
              <h2 className="ck-section-title">
                {tab==='eliminated'?'The Graveyard':tab==='all'?'All Celebrities':'Still Standing'}
              </h2>
            </div>
            <div className="ck-muted">{visibleCelebrities.length} contestants</div>
          </div>

          <div className="ck-controls">
            <input
              className="ck-search"
              placeholder="Search celebrities or categories..."
              value={search}
              onChange={e=>setSearch(e.target.value)}
            />
            <button className={`ck-tab ${tab==='active'?'active':''}`} onClick={()=>setTab('active')}>IN GAME</button>
            <button className={`ck-tab ${tab==='all'?'active':''}`} onClick={()=>setTab('all')}>ALL</button>
            <button className={`ck-tab ${tab==='eliminated'?'active':''}`} onClick={()=>setTab('eliminated')}>GRAVEYARD</button>
          </div>

          <div className="ck-grid">
            {visibleCelebrities.map((person,index)=>{
              const eliminated=Boolean(contestantStatus[person.name]);
              return (
                <article className="ck-card" key={person.name}>
                  <div className="ck-photo-wrap">
                    {photos[person.name]
                      ? <img className="ck-photo" src={photos[person.name]} alt={person.name} loading="lazy"/>
                      : <div className="ck-photo-fallback">{initials(person.name)}</div>}
                    <div className="ck-card-rank">{eliminated?'ELIMINATED':`#${index+1}`}</div>
                  </div>
                  <div className="ck-card-info">
                    <div className="ck-card-field">{person.field}</div>
                    <div className="ck-card-name">{person.name}</div>
                    <div className="ck-card-votes">
                      <span>ROUND VOTES</span>
                      <strong>{(roundVotes[person.name]||0).toLocaleString()}</strong>
                    </div>
                    <button
                      className="ck-vote-btn"
                      disabled={eliminated||!canVote||voting}
                      onClick={()=>openConfirmation(person)}
                    >
                      {eliminated?'ELIMINATED':!canVote?'VOTE UNAVAILABLE':'VOTE OUT'}
                    </button>
                  </div>
                </article>
              );
            })}
            {visibleCelebrities.length===0 && <div className="ck-empty">No contestants found.</div>}
          </div>
        </section>

        <footer className="ck-footer">
          <div className="ck-brand">CELEBRITY <span>KNOCKOUT</span></div>
          <p>44 ICONS ENTER. THE WORLD DECIDES. ONLY ONE REMAINS.</p>
          <small>© 2026 CELEBRITY KNOCKOUT. ENTERTAINMENT COMPETITION.</small>
        </footer>
      </div>

      {selected && modalStatus !== 'reveal' && (
        <div className="ck-modal-backdrop">
          <div className="ck-modal">
            <button className="ck-modal-close" onClick={closeConfirmation}>×</button>
            <div className="ck-eyebrow">YOUR DECISION MATTERS</div>
            <h2>{modalStatus==='error'?'VOTE NOT COMPLETED':'CONFIRM YOUR VOTE'}</h2>
            <p className="ck-modal-copy">
              {modalStatus==='error'
                ? modalMessage
                : 'Are you sure you want to vote this celebrity out of the competition?'}
            </p>
            <div className="ck-modal-person">
              {selectedPhoto && <img src={selectedPhoto} alt={selected.name}/>}
              <strong>{selected.name}</strong>
              <span>{selected.field}</span>
            </div>
            {modalStatus==='loading' ? (
              <div className="ck-modal-loading">RECORDING YOUR VOTE…</div>
            ) : (
              <div className="ck-modal-actions">
                <button className="ck-vote-btn" onClick={submitVote} disabled={voting}>
                  {modalStatus==='error'?'TRY AGAIN':'CONFIRM VOTE'}
                </button>
                <button className="ck-cancel-btn" onClick={closeConfirmation}>CANCEL</button>
              </div>
            )}
          </div>
        </div>
      )}

      {selected && modalStatus === 'reveal' && (
        <div className="ck-modal-backdrop">
          <div className="ck-modal ck-success-modal">
            <div className="ck-eyebrow">THE GLOBAL ARENA HAS SPOKEN</div>
            <h2>THE PEOPLE HAVE SPOKEN.</h2>
            <div className="ck-modal-person">
              {selectedPhoto && <img src={selectedPhoto} alt={selected.name}/>}
              <strong>{selected.name}</strong>
              <span>YOUR VOTE HAS BEEN RECORDED</span>
            </div>
            <p className="ck-modal-copy">{modalMessage}</p>
            <button className="ck-vote-btn" onClick={closeConfirmation}>
              BACK TO THE ARENA
            </button>
          </div>
        </div>
      )}

      {revealRound && (
        <div className="ck-modal-backdrop">
          <div className="ck-modal ck-success-modal">
            <div className="ck-eyebrow">ROUND RESULTS</div>
            <h2>THE ROUND IS COMPLETE.</h2>
            <p className="ck-modal-copy">
              The latest round has been completed. The arena has been updated.
            </p>
            <button className="ck-vote-btn" onClick={()=>setRevealRound(null)}>
              RETURN TO THE ARENA
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

