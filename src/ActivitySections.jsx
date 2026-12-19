
import React, { useEffect, useState } from 'react';

const styles = {
  section: {
    width: '100%',
    maxWidth: '1200px',
    margin: '35px auto',
    padding: '0 16px',
    boxSizing: 'border-box',
    color: '#f7f5f0'
  },
  heading: {
    fontSize: '25px',
    fontWeight: 900,
    letterSpacing: '1.5px',
    margin: '0 0 6px'
  },
  subtitle: {
    color: '#92949b',
    fontSize: '12px',
    marginBottom: '20px'
  },
  panel: {
    background: 'linear-gradient(145deg,#17191e,#101115)',
    border: '1px solid #343238',
    borderRadius: '14px',
    padding: '18px',
    marginBottom: '18px'
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '13px 0',
    borderBottom: '1px solid #292a30'
  },
  flag: {
    fontSize: '25px',
    width: '34px',
    flexShrink: 0
  },
  muted: {
    color: '#999ba3',
    fontSize: '12px'
  },
  name: {
    fontWeight: 750,
    fontSize: '14px',
    marginTop: '4px'
  },
  time: {
    color: '#a3a3aa',
    fontSize: '11px',
    whiteSpace: 'nowrap'
  },
  empty: {
    color: '#92949b',
    textAlign: 'center',
    padding: '24px 8px',
    fontSize: '13px'
  },
  number: {
    color: '#dfbb76',
    fontWeight: 900,
    fontSize: '19px',
    width: '27px'
  },
  votes: {
    marginLeft: 'auto',
    fontWeight: 800,
    fontSize: '14px',
    color: '#f5dca3'
  },
  tag: {
    fontSize: '10px',
    color: '#dfbb76',
    letterSpacing: '1px',
    fontWeight: 800
  },
  message: {
    background: '#101217',
    border: '1px solid #292b32',
    borderRadius: '10px',
    padding: '14px',
    marginTop: '12px'
  },
  messageButton: {
    width: '100%',
    marginTop: '16px',
    padding: '12px',
    border: '1px solid #dfbb76',
    borderRadius: '8px',
    background: 'linear-gradient(135deg,#dfbb76,#f5dca3)',
    color: '#17130b',
    fontSize: '12px',
    fontWeight: 900,
    letterSpacing: '1px',
    cursor: 'pointer'
  }
};

function flag(code) {
  if (!code || !/^[A-Z]{2}$/.test(code)) return '🌐';

  return String.fromCodePoint(
    ...[...code].map(char => 127397 + char.charCodeAt(0))
  );
}

function countryName(code) {
  if (!code) return 'Unknown country';

  try {
    return new Intl.DisplayNames(['en'], {
      type: 'region'
    }).of(code);
  } catch {
    return code;
  }
}

function timeAgo(value) {
  if (!value) return '';

  const date = new Date(
    value.includes('T') ? value : value.replace(' ', 'T') + 'Z'
  );

  if (Number.isNaN(date.getTime())) return '';

  const seconds = Math.max(
    0,
    Math.floor((Date.now() - date.getTime()) / 1000)
  );

  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return Math.floor(seconds / 60) + 'm ago';
  if (seconds < 86400) return Math.floor(seconds / 3600) + 'h ago';

  return Math.floor(seconds / 86400) + 'd ago';
}

export default function ActivitySections() {
  const [data, setData] = useState({
    liveVotes: [],
    topCountries: [],
    graveyard: [],
    voteMessages: []
  });

  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [showAllMessages, setShowAllMessages] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadActivity() {
      try {
        const response = await fetch('/api/vote', {
          cache: 'no-store'
        });

        if (!response.ok) throw new Error('API unavailable');

        const result = await response.json();

        if (!active) return;

        setData({
          liveVotes: result.liveVotes || [],
          topCountries: result.topCountries || [],
          graveyard: result.graveyard || [],
          voteMessages: result.voteMessages || []
        });

        setLastUpdated(new Date());
        setLoading(false);
      } catch {
        if (active) setLoading(false);
      }
    }

    loadActivity();

    const timer = setInterval(loadActivity, 15000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  const visibleMessages = showAllMessages
    ? data.voteMessages
    : data.voteMessages.slice(0, 3);

  return (
    <section style={styles.section}>

      {/* LIVE VOTES */}

      <div style={styles.panel}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '5px'
        }}>
          <h2 style={styles.heading}>LIVE VOTES</h2>

          <span style={{
            color: '#70d69a',
            fontSize: '11px',
            fontWeight: 800
          }}>
            ● LIVE
          </span>
        </div>

        <div style={styles.subtitle}>
          The latest 5 votes from around the world
        </div>

        {loading ? (
          <div style={styles.empty}>Loading live activity...</div>
        ) : data.liveVotes.length === 0 ? (
          <div style={styles.empty}>
            No new votes recorded yet.
            <div style={{ marginTop: '6px' }}>
              Be the first to make your mark.
            </div>
          </div>
        ) : (
          data.liveVotes.slice(0, 5).map(vote => (
            <div key={vote.id} style={styles.item}>
              <div style={styles.flag}>
                {flag(vote.country_code)}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={styles.muted}>
                  VOTED AGAINST
                </div>

                <div style={styles.name}>
                  {vote.celebrity_name || vote.celebrity_id}
                </div>
              </div>

              <div style={styles.time}>
                {timeAgo(vote.created_at)}
              </div>
            </div>
          ))
        )}

        {lastUpdated && (
          <div style={{
            ...styles.muted,
            textAlign: 'center',
            marginTop: '14px'
          }}>
            Updates automatically every 15 seconds
          </div>
        )}
      </div>

      {/* PUBLIC VOTER MESSAGES */}

      <div style={styles.panel}>
        <h2 style={styles.heading}>THE PEOPLE HAVE SPOKEN</h2>

        <div style={styles.subtitle}>
          Real messages from people casting their elimination votes
        </div>

        {loading ? (
          <div style={styles.empty}>Loading public messages...</div>
        ) : data.voteMessages.length === 0 ? (
          <div style={styles.empty}>
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>
              💬
            </div>
            No public messages yet.
            <div style={{ marginTop: '6px' }}>
              Share your reason when casting your next vote.
            </div>
          </div>
        ) : (
          <>
            {visibleMessages.map((item, index) => (
              <div
                key={item.id || index}
                style={styles.message}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '9px',
                  marginBottom: '10px'
                }}>
                  <span style={{ fontSize: '21px' }}>
                    {flag(item.country_code)}
                  </span>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={styles.name}>
                      {countryName(item.country_code)}
                    </div>

                    <div style={styles.muted}>
                      VOTED AGAINST {item.celebrity_name || item.celebrity_id}
                    </div>
                  </div>

                  <span style={styles.time}>
                    {timeAgo(item.created_at)}
                  </span>
                </div>

                <div style={{
                  fontSize: '14px',
                  lineHeight: 1.65,
                  color: '#f0eee9',
                  overflowWrap: 'anywhere'
                }}>
                  "{item.message}"
                </div>
              </div>
            ))}

            {data.voteMessages.length > 3 && (
              <button
                type="button"
                style={styles.messageButton}
                onClick={() => setShowAllMessages(!showAllMessages)}
              >
                {showAllMessages ? 'SHOW LESS' : 'VIEW ALL'}
              </button>
            )}
          </>
        )}

        <div style={{
          ...styles.muted,
          marginTop: '14px',
          textAlign: 'center'
        }}>
          Public messages refresh every 15 seconds
        </div>
      </div>

      {/* GRAVEYARD */}

      <div style={styles.panel}>
        <h2 style={styles.heading}>THE GRAVEYARD</h2>

        <div style={styles.subtitle}>
          The celebrities who have fallen
        </div>

        {data.graveyard.length === 0 ? (
          <div style={styles.empty}>
            <div style={{ fontSize: '30px', marginBottom: '8px' }}>
              💀
            </div>
            No celebrities eliminated yet.
            <div style={{ marginTop: '6px' }}>
              The graveyard awaits its first name.
            </div>
          </div>
        ) : (
          data.graveyard.map((person, index) => (
            <div
              key={`${person.celebrity_id}-${index}`}
              style={styles.item}
            >
              <div style={{
                fontSize: '24px',
                width: '34px'
              }}>
                💀
              </div>

              <div style={{ flex: 1 }}>
                <div style={styles.name}>
                  {person.celebrity_name || person.celebrity_id}
                </div>

                <div style={styles.muted}>
                  Round {person.round_number || '?'} · ELIMINATED
                </div>
              </div>

              <div style={{
                textAlign: 'right',
                fontWeight: 850,
                fontSize: '13px'
              }}>
                {Number(person.vote_count || 0).toLocaleString()}
                <div style={styles.muted}>votes</div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* TOP COUNTRIES */}

      <div style={styles.panel}>
        <h2 style={styles.heading}>TOP 5 COUNTRIES</h2>

        <div style={styles.subtitle}>
          Countries voting against celebrities
        </div>

        {data.topCountries.length === 0 ? (
          <div style={styles.empty}>
            Country rankings will appear as votes are recorded.
          </div>
        ) : (
          data.topCountries.map((country, index) => (
            <div key={country.country_code} style={styles.item}>
              <div style={styles.number}>
                {index + 1}
              </div>

              <div style={{ fontSize: '25px' }}>
                {flag(country.country_code)}
              </div>

              <div style={{
                flex: 1,
                fontSize: '14px',
                fontWeight: 750
              }}>
                {countryName(country.country_code)}
              </div>

              <div style={styles.votes}>
                {Number(country.votes).toLocaleString()}
              </div>
            </div>
          ))
        )}

        <div style={{
          ...styles.muted,
          marginTop: '14px',
          lineHeight: 1.6
        }}>
          Country rankings use reported voter countries.
          Unknown locations are excluded.
        </div>
      </div>

    </section>
  );
}
