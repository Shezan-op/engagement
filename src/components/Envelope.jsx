import React, { useEffect, useState } from 'react';
import { MailOpen, Sparkles } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { CornerArabesque, CrescentStar, HangingLantern } from './IslamicDecorations';

export default function Envelope({ onOpenComplete }) {
  const [stage, setStage] = useState('sealed'); // 'sealed' | 'opening' | 'revealing'
  const [withMusic, setWithMusic] = useState(true);

  const { couple, envelope, islamicWording, event } = EVENT_CONFIG;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const handleOpen = () => {
    if (stage !== 'sealed') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setStage('revealing');
      onOpenComplete({ startAudio: withMusic });
      return;
    }

    setStage('opening');

    window.setTimeout(() => {
      setStage('revealing');
      window.setTimeout(() => {
        onOpenComplete({ startAudio: withMusic });
      }, 850);
    }, 1150);
  };

  return (
    <div
      className={`envelope-overlay ${
        stage === 'opening' ? 'is-opening' : stage === 'revealing' ? 'is-revealing' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Royal Emerald Islamic Engagement Envelope"
    >
      <div className="islamic-geo-overlay" aria-hidden="true" />

      <div className="hero-lanterns-bar" aria-hidden="true">
        <div className="hero-lantern-cluster">
          <HangingLantern height={120} delay="0s" />
          <HangingLantern className="hero-lantern-secondary" height={86} delay="-1.6s" />
        </div>
        <div className="hero-lantern-cluster">
          <HangingLantern className="hero-lantern-secondary" height={86} delay="-2.8s" />
          <HangingLantern height={120} delay="-0.9s" />
        </div>
      </div>

      <div className="envelope-stage">
        <div
          className="envelope-body"
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpen();
            }
          }}
          aria-label="Click envelope to open invitation"
        >
          <div className="envelope-inner-frame" />

          <CornerArabesque className="corner-ornament tl" />
          <CornerArabesque className="corner-ornament tr" flipX />
          <CornerArabesque className="corner-ornament bl" flipY />
          <CornerArabesque className="corner-ornament br" flipX flipY />

          {/* Emerging Ivory & Gold Invitation Card */}
          <div className="envelope-card-insert" aria-hidden={stage === 'sealed'}>
            <CrescentStar size={28} />
            <div
              style={{
                fontFamily: 'var(--font-arabic)',
                fontSize: 'clamp(1.05rem, 3vw, 1.45rem)',
                color: '#064E3B',
                marginTop: '0.2rem',
              }}
            >
              {islamicWording.arabicBismillah}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'clamp(0.84rem, 2.3vw, 1.12rem)',
                letterSpacing: '0.1em',
                color: '#064E3B',
                marginTop: '0.35rem',
              }}
            >
              {couple.groomName} &amp; {couple.brideName}
            </div>
            <div
              style={{
                marginTop: '0.35rem',
                fontFamily: 'var(--font-display)',
                fontSize: '0.72rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#D4AF37',
                fontWeight: 700,
              }}
            >
              {event.shortDate} &bull; {event.venueName}
            </div>
          </div>

          <div className="envelope-pocket">
            <svg width="100%" height="100%" viewBox="0 0 500 344" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="emeraldPocketGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#047857" />
                  <stop offset="60%" stopColor="#064E3B" />
                  <stop offset="100%" stopColor="#04392B" />
                </linearGradient>
              </defs>
              <polygon points="0,344 0,48 250,192 500,48 500,344" fill="url(#emeraldPocketGrad)" />
              <polyline points="0,48 250,192 500,48" fill="none" stroke="#D4AF37" strokeWidth="1.8" />
            </svg>
          </div>

          <div className="envelope-flap">
            <svg width="100%" height="100%" viewBox="0 0 500 200" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="emeraldFlapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#047857" />
                  <stop offset="100%" stopColor="#064E3B" />
                </linearGradient>
              </defs>
              <polygon points="0,0 500,0 250,192" fill="url(#emeraldFlapGrad)" stroke="#D4AF37" strokeWidth="2" />
              <path d="M190 16H310" stroke="#E8D5A3" strokeOpacity="0.6" strokeWidth="1" />
            </svg>
          </div>

          <button
            type="button"
            className="wax-seal-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleOpen();
            }}
            aria-label="Break golden wax seal and open invitation"
          >
            <CrescentStar size={28} />
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.56rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginTop: '1px',
              }}
            >
              {couple.monogram}
            </span>
          </button>
        </div>
      </div>

      <div className="envelope-caption-area">
        <p
          style={{
            margin: '0 0 0.45rem',
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.35rem, 3vw, 1.85rem)',
            color: '#E8D5A3',
            letterSpacing: '0.04em',
          }}
        >
          {envelope.subtitle}
        </p>

        <p
          style={{
            margin: '0 0 1.4rem',
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: 'clamp(0.88rem, 2vw, 1.05rem)',
            letterSpacing: '0.18em',
            color: '#FFFFFF',
          }}
        >
          {couple.groomName} &amp; {couple.brideName}
        </p>

        <button type="button" className="btn-gold" onClick={handleOpen}>
          <MailOpen size={18} />
          <span>{envelope.buttonLabel}</span>
          <Sparkles size={16} />
        </button>

        <div style={{ marginTop: '1rem' }}>
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              cursor: 'pointer',
              fontSize: '0.86rem',
              color: '#FAF9F3',
            }}
          >
            <input
              type="checkbox"
              checked={withMusic}
              onChange={(e) => setWithMusic(e.target.checked)}
              style={{ accentColor: '#D4AF37', width: '15px', height: '15px' }}
            />
            <span>Play serene nasheed audio on open (optional)</span>
          </label>
        </div>
      </div>
    </div>
  );
}
