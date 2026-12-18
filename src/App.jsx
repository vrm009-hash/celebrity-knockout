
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
  const highestVotes = Math.max(0, ...Object.values(roundVotes));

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
        body{margin:0;background:#f5f0e7;color:#292018;font-family:'DM Sans',sans-serif}
        button,input{font:inherit}
        button{cursor:pointer}
        .ck-app{min-height:100vh;background:#f5f0e7;color:#292018;overflow:hidden}
        .ck-wrap{width:min(1200px,94%);margin:auto}
        .ck-topline{height:5px;background:linear-gradient(90deg,#7d171e,#c08d38,#f4dfaa,#c08d38,#7d171e)}
        .ck-nav{height:76px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #d8cdb8}
        .ck-brand{font-size:18px;letter-spacing:2px;font-weight:900;color:#8a1e25}
        .ck-brand span{color:#9d772e}
        .ck-nav-right{display:flex;align-items:center;gap:12px}
        .ck-live{font-size:9px;letter-spacing:2px;color:#8d2027;border:1px solid #cda9a0;padding:9px 13px;border-radius:30px;background:#fffaf3}
        .ck-live i{display:inline-block;width:6px;height:6px;border-radius:50%;background:#b51f2b;margin-right:6px}
        .ck-hero{position:relative;min-height:470px;border-radius:0 0 25px 25px;overflow:hidden;background:linear-gradient(105deg,#fffaf0 0%,#f2e5cc 52%,#e2c99d 100%);display:grid;grid-template-columns:1.05fr .95fr;align-items:center;padding:55px 6%;box-shadow:0 16px 35px #75551c12}
        .ck-hero:before{content:'';position:absolute;width:470px;height:470px;border:1px solid #bd974b45;border-radius:50%;right:3%;top:-8%;box-shadow:0 0 0 30px #bd974b0a,0 0 0 70px #bd974b08}
        .ck-hero-copy{position:relative;z-index:2}
        .ck-kicker{font-size:10px;letter-spacing:4px;font-weight:900;color:#9a742f}
        .ck-hero h1{font-family:'Playfair Display',serif;font-size:clamp(46px,7vw,82px);line-height:.98;margin:19px 0;color:#38291d;letter-spacing:-2px}
        .ck-hero h1 em{font-style:normal;color:#a21e28}
        .ck-hero p{max-width:460px;color:#776858;font-size:14px;line-height:1.8}
        .ck-hero-cta{display:inline-flex;margin-top:18px;padding:14px 22px;background:linear-gradient(110deg,#851923,#b52732);color:#fff8ed;text-decoration:none;border-radius:4px;font-size:10px;letter-spacing:2px;font-weight:900;box-shadow:0 8px 20px #8e1d2633}
        .ck-hero-art{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;min-height:330px}
        .ck-orbit{position:absolute;width:310px;height:310px;border:1px solid #b38a3d80;border-radius:50%;box-shadow:0 0 0 18px #b38a3d0b,0 0 0 48px #b38a3d08}
        .ck-orbit:after{content:'';position:absolute;inset:24px;border:1px dashed #b38a3d80;border-radius:50%}
        .ck-hero-medal{width:205px;height:205px;border-radius:50%;background:radial-gradient(circle at 35% 28%,#fff4d3,#d5b36e 48%,#9c6e28 75%,#f0d28e);display:flex;align-items:center;justify-content:center;box-shadow:0 20px 55px #72501e45,inset 0 0 0 8px #f8e7b6,inset 0 0 0 11px #9c712e;transform:rotate(-8deg)}
        .ck-medal-inner{width:155px;height:155px;border:1px solid #8b622b;border-radius:50%;display:flex;align-items:center;justify-content:center;text-align:center;color:#704a1e;font-family:'Playfair Display',serif;font-size:25px;font-weight:800;line-height:1.05}
        .ck-medal-inner span{display:block;font-family:'DM Sans',sans-serif;font-size:8px;letter-spacing:3px;margin-top:8px}
        .ck-floating{position:absolute;background:#fffaf0;border:1px solid #d8c18d;box-shadow:0 12px 25px #57401c1c;padding:12px 15px;font-size:9px;letter-spacing:2px;color:#8a2029;font-weight:900}
        .ck-floating.one{top:22px;right:0;transform:rotate(5deg)}
        .ck-floating.two{bottom:22px;left:0;transform:rotate(-5deg);color:#8b692e}
        .ck-round{margin:25px 0;background:#fffaf2;border:1px solid #e1d4bb;border-radius:14px;padding:21px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;box-shadow:0 8px 25px #60471b0a}
        .ck-stat{text-align:center;border-right:1px solid #e8decd}
        .ck-stat:last-child{border:0}
        .ck-stat-label{font-size:9px;letter-spacing:2px;color:#93816a;font-weight:800}
        .ck-stat-value{font-size:27px;font-weight:900;color:#8c2028;margin-top:7px;font-variant-numeric:tabular-nums}
        .ck-stat-sub{font-size:9px;color:#a39480;margin-top:4px;letter-spacing:1px}
        .ck-section{margin:48px auto}
        .ck-section-head{display:flex;justify-content:space-between;align-items:end;gap:15px;margin-bottom:19px}
        .ck-section h2{font-family:'Playfair Display',serif;font-size:30px;margin:0;color:#35281d}
        .ck-muted{font-size:11px;color:#94836e;margin-top:7px}
        .ck-count{font-size:10px;letter-spacing:2px;color:#9b742d;font-weight:900}
        .ck-title-rule{height:2px;width:50px;background:linear-gradient(90deg,#a21e28,#d2aa5e);margin-top:12px}
        .ck-leaderboard{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:11px}
        .ck-leader{background:#fffaf2;border:1px solid #e5d8c0;border-radius:10px;padding:14px;box-shadow:0 6px 18px #6d4e1d0a}
        .ck-leader-top{display:flex;justify-content:space-between;color:#9b8b75;font-size:10px}
        .ck-leader-name{font-size:12px;font-weight:800;margin:11px 0 9px;color:#403126;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .ck-meter{height:5px;background:#eee4d4;border-radius:8px;overflow:hidden}
        .ck-meter span{display:block;height:100%;background:linear-gradient(90deg,#8d1e28,#c23a3c,#d6b46d);border-radius:8px}
        .ck-arena-banner{background:linear-gradient(110deg,#751923,#a5222c 55%,#57151d);color:#fff2dd;padding:25px 28px;border-radius:12px;display:flex;justify-content:space-between;align-items:center;gap:15px;box-shadow:0 12px 25px #7d19232b}
        .ck-arena-banner h2{font-family:'Playfair Display',serif;font-size:27px;margin:0;color:#fff1d9}
        .ck-arena-banner p{font-size:11px;color:#f0c9b8;margin:7px 0 0}
        .ck-arena-number{font-family:'Playfair Display',serif;font-size:43px;color:#f0d18d}
        .ck-controls{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:20px 0}
        .ck-tabs{display:flex;gap:6px;flex-wrap:wrap}
        .ck-tab{border:1px solid #d9cbb4;background:#fffaf2;color:#766754;border-radius:30px;padding:10px 15px;font-size:10px;font-weight:800}
        .ck-tab.active{background:#8e2029;color:#fff4e4;border-color:#8e2029;box-shadow:0 5px 12px #8e202926}
        .ck-search{margin-left:auto;min-width:180px;max-width:280px;flex:1;background:#fffaf2;border:1px solid #d9cbb4;color:#44372a;padding:11px 15px;border-radius:30px;outline:none;font-size:12px}
        .ck-search:focus{border-color:#b18a42;box-shadow:0 0 0 3px #b18a421c}
        .ck-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:17px}
        .ck-card{position:relative;background:#fffaf2;border:1px solid #e2d5bf;border-radius:12px;overflow:hidden;transition:transform .25s,box-shadow .25s,border-color .25s;box-shadow:0 8px 22px #60471b0c}
        .ck-card:hover{transform:translateY(-5px);border-color:#c5a25d;box-shadow:0 16px 30px #60471b1c}
        .ck-photo{width:100%;height:220px;object-fit:cover;object-position:center 25%;display:block;background:#e4d8c4;transition:transform .4s}
        .ck-card:hover .ck-photo{transform:scale(1.035)}
        .ck-placeholder{height:220px;display:flex;align-items:center;justify-content:center;font-size:38px;font-weight:900;color:#a27a34;background:linear-gradient(135deg,#f5e9d1,#ddc99f)}
        .ck-card-body{padding:14px}
        .ck-field{font-size:8px;letter-spacing:2px;color:#a07b39;font-weight:900}
        .ck-name{font-size:14px;font-weight:900;margin:8px 0 11px;min-height:34px;color:#3b2b20}
        .ck-votes{display:flex;justify-content:space-between;align-items:center;font-size:9px;color:#97866f;margin-bottom:12px}
        .ck-votes strong{color:#92232a;font-size:14px}
        .ck-vote-btn{width:100%;border:0;background:linear-gradient(105deg,#811923,#b32731);color:#fff7e9;border-radius:5px;padding:12px 6px;font-size:10px;font-weight:900;letter-spacing:1.5px;box-shadow:0 5px 12px #8e202925;transition:.2s}
        .ck-vote-btn:hover:not(:disabled){background:linear-gradient(105deg,#a11f2b,#d03a42);transform:translateY(-1px)}
        .ck-vote-btn:disabled{background:#d7cbbb;color:#9e927f;box-shadow:none;cursor:not-allowed}
        .ck-eliminated{position:absolute;inset:0;background:#6e101dbd;display:flex;align-items:center;justify-content:center;color:#fff0df;font-size:17px;font-weight:900;letter-spacing:4px;transform:none;pointer-events:none;text-shadow:0 2px 8px #0008}
        .ck-notice{background:#fff6e7;border:1px solid #e2c78f;color:#84662d;border-radius:9px;padding:13px;text-align:center;font-size:11px;margin-bottom:17px}
        .ck-grave{border:1px solid #e0d0b8;border-radius:13px;padding:20px;background:#fffaf2;box-shadow:0 8px 20px #60471b0a}
        .ck-grave-list{display:flex;flex-wrap:wrap;gap:8px}
        .ck-grave-person{font-size:11px;color:#92242b;background:#f6e7e2;border:1px solid #e8c9c1;padding:9px 12px;border-radius:30px}
        .ck-footer{background:#34231e;color:#e4cfaa;text-align:center;font-size:10px;letter-spacing:2px;padding:30px 10px;margin-top:60px}
      `}</style>
      <style>{`
        .ck-content{max-width:1240px;margin:auto;padding:0 24px}
        .ck-topline{height:5px;background:linear-gradient(90deg,#8e1726,#d6ad61,#f3dfaa,#b51e30,#8e1726)}
        .ck-nav{display:flex;justify-content:space-between;align-items:center;padding:22px 0;border-bottom:1px solid #e7d9c5}
        .ck-brand{font-family:Georgia,serif;font-size:20px;font-weight:900;letter-spacing:2px;color:#35231f}
        .ck-brand span{color:#a51d2d}
        .ck-nav-tag{font-size:10px;letter-spacing:2px;color:#9a8068}
        .ck-hero{display:grid;grid-template-columns:1.2fr .8fr;gap:35px;align-items:center;padding:55px 0 45px}
        .ck-kicker{color:#a51d2d;font-size:11px;font-weight:900;letter-spacing:4px}
        .ck-headline{font-family:Georgia,serif;font-size:clamp(42px,7vw,82px);line-height:.98;letter-spacing:-3px;color:#30201d;margin:17px 0}
        .ck-headline span{color:#a51d2d}
        .ck-subtitle{color:#816c5d;font-size:15px;line-height:1.8;max-width:520px}
        .ck-hero-art{background:linear-gradient(145deg,#fffaf0,#f1dfc2);border:1px solid #dfc99f;border-radius:8px;padding:28px;text-align:center;box-shadow:0 20px 55px #6d43221c;position:relative;overflow:hidden}
        .ck-hero-art:before{content:"";position:absolute;inset:10px;border:1px solid #d6b76f;pointer-events:none}
        .ck-hero-medal{width:150px;height:150px;margin:8px auto 18px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#fff4cb,#d5ae62 55%,#8c6028);box-shadow:0 10px 35px #8b5b3545,inset 0 0 0 7px #f8e8bd,inset 0 0 0 10px #b88c43}
        .ck-hero-medal span{font-size:67px;color:#fff7e5;text-shadow:0 3px 8px #80531c}
        .ck-hero-art strong{display:block;font-family:Georgia,serif;font-size:23px;color:#432b22;letter-spacing:2px}
        .ck-hero-art small{display:block;margin-top:8px;font-size:10px;letter-spacing:3px;color:#9a7651}
        .ck-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:12px 0 35px}
        .ck-stat{background:#fffdf8;border:1px solid #eadcc6;padding:18px 15px;border-radius:5px}
        .ck-stat strong{display:block;font-family:Georgia,serif;font-size:27px;color:#38251f}
        .ck-stat span{display:block;margin-top:5px;color:#9a8068;font-size:9px;letter-spacing:1.5px;font-weight:800}
        .ck-round{display:flex;align-items:center;justify-content:space-between;gap:20px;background:linear-gradient(105deg,#781725,#a91f31 65%,#4c1420);color:#fff4df;padding:22px 26px;border-radius:5px;box-shadow:0 10px 28px #8b18252c}
        .ck-round small{display:block;font-size:9px;letter-spacing:3px;color:#eacb9c}
        .ck-round strong{display:block;font-family:Georgia,serif;font-size:25px;margin-top:5px}
        .ck-clock{font-family:monospace;font-size:25px;font-weight:900;letter-spacing:2px;white-space:nowrap}
        .ck-section{margin-top:48px}
        .ck-section-head{display:flex;justify-content:space-between;align-items:end;gap:15px;margin-bottom:18px}
        .ck-eyebrow{font-size:9px;color:#a51d2d;font-weight:900;letter-spacing:3px}
        .ck-section-title{font-family:Georgia,serif;font-size:32px;color:#38251f;margin:6px 0 0}
        .ck-muted{font-size:12px;color:#967e69}
        .ck-leaderboard{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
        .ck-leader{display:flex;align-items:center;gap:12px;background:#fffdf8;border:1px solid #eadcc6;padding:13px;border-radius:5px}
        .ck-rank{font-family:Georgia,serif;color:#b08b4e;font-size:23px}
        .ck-leader strong{display:block;font-size:12px;color:#38251f}
        .ck-leader small{font-size:10px;color:#9a8068}
        .ck-arena-banner{margin-top:45px;background:#35231f;color:#f5e8d0;padding:25px;border-radius:5px;display:flex;justify-content:space-between;align-items:center;gap:15px}
        .ck-arena-banner strong{font-family:Georgia,serif;font-size:24px}
        .ck-arena-banner span{font-size:10px;letter-spacing:2px;color:#d8b879}
        .ck-controls{display:flex;gap:10px;flex-wrap:wrap;margin:20px 0}
        .ck-search{flex:1;min-width:180px;padding:13px 15px;border:1px solid #e1d2bd;background:#fffdf8;border-radius:4px;font-size:13px;outline:none;color:#38251f}
        .ck-tab{padding:12px 17px;border:1px solid #dfcfb8;background:#fffdf8;color:#765d4b;font-size:10px;font-weight:900;letter-spacing:1px;border-radius:4px;cursor:pointer}
        .ck-tab.active{background:#8f1928;color:#fff4df;border-color:#8f1928}
        .ck-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
        .ck-card{background:#fffdf8;border:1px solid #e8d9c4;border-radius:5px;overflow:hidden;position:relative;box-shadow:0 5px 18px #57351b0a;transition:transform .2s,box-shadow .2s}
        .ck-card:hover{transform:translateY(-4px);box-shadow:0 15px 30px #57351b20}
        .ck-photo-wrap{height:210px;background:linear-gradient(145deg,#ead9bd,#f8f0e3);position:relative;overflow:hidden}
        .ck-photo{width:100%;height:100%;object-fit:cover;object-position:center 25%}
        .ck-photo-fallback{height:100%;display:grid;place-items:center;font-family:Georgia,serif;font-size:45px;color:#a17b43}
        .ck-card-rank{position:absolute;top:10px;left:10px;background:#fff4df;color:#7e1c29;padding:6px 9px;font-size:10px;font-weight:900}
        .ck-card-info{padding:15px}
        .ck-card-field{font-size:9px;color:#a51d2d;letter-spacing:1.5px;font-weight:900}
        .ck-card-name{font-family:Georgia,serif;font-size:18px;color:#38251f;margin:7px 0 12px;min-height:42px}
        .ck-card-votes{display:flex;justify-content:space-between;border-top:1px solid #eee2d1;padding-top:11px;font-size:10px;color:#947c65}
        .ck-card-votes strong{color:#8f1928;font-size:13px}
        .ck-vote-btn{width:100%;border:0;background:linear-gradient(100deg,#8e1726,#bd2637);color:#fff5e6;padding:13px 8px;margin-top:13px;font-size:10px;font-weight:900;letter-spacing:1.5px;cursor:pointer;border-radius:3px}
        .ck-vote-btn:disabled{background:#c9bdb0;color:#fff;cursor:not-allowed}
        .ck-grave{background:#f5eee3;border:1px solid #e3d2bb;border-radius:4px;padding:13px;display:flex;justify-content:space-between;align-items:center;gap:10px}
        .ck-grave strong{font-family:Georgia,serif;color:#543a2e;font-size:15px}
        .ck-grave span{font-size:10px;color:#967e69}
        .ck-empty{grid-column:1/-1;text-align:center;padding:45px 10px;color:#9a8068;background:#fffdf8;border:1px dashed #d8c5aa}
        .ck-footer{background:#34231e;color:#e4cfaa;text-align:center;font-size:10px;letter-spacing:2px;padding:30px 10px;margin-top:60px}
      `}</style>
            <div className="ck-topline" />
      <div className="ck-content">
        <nav className="ck-nav">
          <div className="ck-brand">CELEBRITY <span>KNOCKOUT</span></div>
          <div className="ck-nav-tag">THE GLOBAL ELIMINATION ARENA</div>
        </nav>

        <section className="ck-hero">
          <div>
            <div className="ck-kicker">44 ICONS. ONE SURVIVOR.</div>
            <h1 className="ck-headline">FAME IS<br />NOT <span>IMMORTAL.</span></h1>
            <p className="ck-subtitle">
              The world's biggest names enter the arena. Every round, the global audience decides who stays and who falls.
            </p>
          </div>
          <div className="ck-hero-art">
            <div className="ck-hero-medal"><span>★</span></div>
            <strong>THE LAST ICON</strong>
            <small>ONLY ONE WILL REMAIN</small>
          </div>
        </section>

        <section className="ck-stats">
          <div className="ck-stat"><strong>{activeCelebrities.length}</strong><span>STILL IN THE ARENA</span></div>
          <div className="ck-stat"><strong>{eliminatedCelebrities.length}</strong><span>ELIMINATED</span></div>
          <div className="ck-stat"><strong>{totalRoundVotes.toLocaleString()}</strong><span>ROUND VOTES</span></div>
          <div className="ck-stat"><strong>{totalLifetimeVotes.toLocaleString()}</strong><span>ALL-TIME VOTES</span></div>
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
            {leaderboard.length===0 && <div className="ck-empty">The arena is waiting for its first votes.</div>}
          </div>
        </section>

        <div className="ck-arena-banner">
          <div>
            <strong>ENTER THE ARENA</strong>
            <div style={{marginTop:7}}><span>YOUR VOTE DECIDES WHO FALLS NEXT.</span></div>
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

        <section className="ck-section">
          <div className="ck-eyebrow">THE FALLEN</div>
          <h2 className="ck-section-title">The Graveyard</h2>
          <p className="ck-muted">Every eliminated contestant is remembered here.</p>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:10,marginTop:18}}>
            {eliminatedCelebrities.map(person=>(
              <div className="ck-grave" key={person.name}>
                <strong>{person.name}</strong>
                <span>ELIMINATED</span>
              </div>
            ))}
            {eliminatedCelebrities.length===0 && <div className="ck-empty">No one has fallen yet.</div>}
          </div>
        </section>
      </div>

      <footer className="ck-footer">
        CELEBRITY KNOCKOUT · THE WORLD DECIDES · ONE SURVIVOR
      </footer>

      {modal && (
        <div style={{
          position:'fixed',inset:0,zIndex:1000,background:'#21120edb',
          display:'grid',placeItems:'center',padding:20
        }}>
          <div style={{
            width:'100%',maxWidth:430,background:'#fffaf0',
            border:'2px solid #c6a15e',padding:30,textAlign:'center',
            borderRadius:6,boxShadow:'0 25px 90px #0008'
          }}>
            <div style={{fontSize:11,letterSpacing:3,color:'#a51d2d',fontWeight:900}}>
              {modal==='confirm'?'FINAL DECISION':modal==='success'?'VOTE CONFIRMED':'ARENA NOTICE'}
            </div>
            <h2 style={{fontFamily:'Georgia,serif',fontSize:30,color:'#38251f',margin:'15px 0'}}>
              {modal==='confirm'?'Eliminate this celebrity?':modal==='success'?'Your vote is recorded.':'Something went wrong'}
            </h2>
            {modal==='confirm' && selected && (
              <div style={{fontFamily:'Georgia,serif',fontSize:23,color:'#941b2a',margin:'15px 0'}}>
                {selected.name}
              </div>
            )}
            <p style={{color:'#806b59',fontSize:13,lineHeight:1.7}}>
              {modal==='confirm'
                ?'Your vote will count towards this round’s elimination. This decision cannot be reversed.'
                :modalMessage}
            </p>
            {modal==='confirm' ? (
              <div style={{display:'flex',gap:10,marginTop:24}}>
                <button onClick={closeModal} disabled={voting} style={{
                  flex:1,padding:14,border:'1px solid #d9c6a8',
                  background:'#fff',color:'#594638',fontWeight:900
                }}>CANCEL</button>
                <button onClick={submitVote} disabled={voting} style={{
                  flex:1,padding:14,border:0,
                  background:'#941b2a',color:'#fff',fontWeight:900
                }}>{voting?'SUBMITTING...':'CONFIRM VOTE'}</button>
              </div>
            ):(
              <button onClick={closeModal} style={{
                marginTop:20,width:'100%',padding:14,border:0,
                background:'#941b2a',color:'#fff',fontWeight:900
              }}>CONTINUE</button>
            )}
          </div>
        </div>
      )}

      {revealRound && (
        <div style={{
          position:'fixed',inset:0,zIndex:1100,background:'#210b12f2',
          display:'grid',placeItems:'center',padding:22
        }}>
          <div style={{
            width:'100%',maxWidth:520,textAlign:'center',
            color:'#fff3df',border:'1px solid #cba45d',
            padding:'40px 25px',background:'linear-gradient(145deg,#641523,#250d16)',
            boxShadow:'0 20px 80px #0009'
          }}>
            <div style={{fontSize:11,letterSpacing:4,color:'#e8c57f'}}>THE ROUND IS OVER</div>
            <h2 style={{fontFamily:'Georgia,serif',fontSize:38,margin:'18px 0'}}>THE FALLEN</h2>
            <p style={{color:'#e7cda9'}}>These contestants have been eliminated.</p>
            {(revealRound.eliminations||[]).map(person=>(
              <div key={person.celebrity_id} style={{
                margin:'12px auto',padding:15,maxWidth:350,
                borderTop:'1px solid #b88d52',borderBottom:'1px solid #b88d52'
              }}>
                <strong style={{fontFamily:'Georgia,serif',fontSize:23}}>
                  {person.celebrity_id}
                </strong>
                <div style={{fontSize:11,color:'#e6c27d',marginTop:6}}>
                  {person.vote_count} ELIMINATION VOTES
                </div>
              </div>
            ))}
            <button onClick={closeReveal} style={{
              marginTop:22,padding:'14px 30px',border:0,
              background:'#d2ad68',color:'#321820',fontWeight:900,
              letterSpacing:2
            }}>RETURN TO THE ARENA</button>
          </div>
        </div>
      )}

      <style>{`
        @media(max-width:850px){
          .ck-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
          .ck-hero{grid-template-columns:1fr .8fr}
        }
        @media(max-width:600px){
          .ck-content{padding:0 13px}
          .ck-nav-tag{font-size:8px;letter-spacing:1px}
          .ck-brand{font-size:15px}
          .ck-hero{grid-template-columns:1fr;gap:22px;padding:38px 0 28px}
          .ck-headline{font-size:54px}
          .ck-hero-art{padding:17px}
          .ck-hero-medal{width:105px;height:105px}
          .ck-hero-medal span{font-size:48px}
          .ck-stats{grid-template-columns:repeat(2,1fr);gap:8px}
          .ck-stat{padding:13px}
          .ck-stat strong{font-size:23px}
          .ck-round{padding:17px;gap:10px}
          .ck-round strong{font-size:20px}
          .ck-clock{font-size:18px}
          .ck-section-title{font-size:26px}
          .ck-leaderboard{grid-template-columns:1fr}
          .ck-arena-banner{padding:18px}
          .ck-arena-banner strong{font-size:19px}
          .ck-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
          .ck-photo-wrap{height:155px}
          .ck-card-info{padding:10px}
          .ck-card-name{font-size:15px;min-height:38px}
          .ck-vote-btn{font-size:9px;padding:12px 4px}
          .ck-controls{gap:6px}
          .ck-tab{padding:10px 11px;font-size:9px}
        }
      `}</style>
    </main>
  );
}
