import React from 'react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { CrescentStar, FloralFiligree, OrnamentalDivider } from './IslamicDecorations';

export default function Footer({ onReplayEnvelope }) {
  const { couple, event, footer } = EVENT_CONFIG;

  return (
    <footer className="royal-footer">
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <CrescentStar size={38} />

        <p
          style={{
            margin: '1rem 0 1.25rem',
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.15rem, 2.4vw, 1.42rem)',
            color: '#FAF9F3',
            lineHeight: 1.65,
          }}
        >
          {footer.message}
        </p>

        <FloralFiligree />

        <p
          style={{
            margin: '1.15rem 0 0.3rem',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(1.05rem, 2.2vw, 1.35rem)',
            letterSpacing: '0.14em',
            color: '#E8D5A3',
          }}
        >
          {couple.groomName} &amp; {couple.brideName}
        </p>

        <p style={{ margin: 0, fontSize: '0.95rem', color: '#FAF9F3' }}>
          {event.displayDate} &bull; {event.venueName}, {event.venueCity}
        </p>

        <OrnamentalDivider />

        <nav className="footer-nav" aria-label="Invitation sections">
          <a href="#invitation">Invitation</a>
          <a href="#countdown">Countdown</a>
          <a href="#details">Event Details</a>
          <a href="#google-maps">Google Maps</a>
          <a href="#invitation-card">Download Card</a>
        </nav>

        {onReplayEnvelope && (
          <div style={{ margin: '1.15rem 0 0' }}>
            <button type="button" className="btn-outline-gold" onClick={onReplayEnvelope}>
              Replay Opening Envelope
            </button>
          </div>
        )}
      </div>
    </footer>
  );
}
