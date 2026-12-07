import React, { useEffect, useState } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { EVENT_CONFIG } from './config/eventConfig';
import CandleCursor from './components/CandleCursor';
import Envelope from './components/Envelope';
import Countdown from './components/Countdown';
import EventDetails from './components/EventDetails';
import InvitationCard from './components/InvitationCard';
import MusicPlayer from './components/MusicPlayer';
import Footer from './components/Footer';
import {
  CornerArabesque,
  CrescentStar,
  FloatingGoldParticles,
  FloralFiligree,
  HangingLantern,
  OrnamentalDivider,
} from './components/IslamicDecorations';

export default function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [audioStartSignal, setAudioStartSignal] = useState(0);

  const { couple, islamicWording, event } = EVENT_CONFIG;

  const handleOpenComplete = ({ startAudio }) => {
    setIsEnvelopeOpen(true);
    if (startAudio) {
      setAudioStartSignal((prev) => prev + 1);
    }
  };

  const handleReplayEnvelope = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsEnvelopeOpen(false);
  };

  useEffect(() => {
    if (!isEnvelopeOpen) return undefined;

    const sections = document.querySelectorAll('.reveal-section');
    if (!('IntersectionObserver' in window)) {
      sections.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );

    sections.forEach((el) => observer.observe(el));

    const handleHashChange = () => {
      const id = window.location.hash.replace('#', '');
      if (!id) return;
      const target = document.getElementById(id);
      if (target && target.classList.contains('reveal-section')) {
        target.classList.add('is-visible');
      }
    };
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [isEnvelopeOpen]);

  return (
    <div className="app-root">
      <div className="islamic-geo-overlay" aria-hidden="true" />
      <FloatingGoldParticles count={16} />
      <CandleCursor />

      {!isEnvelopeOpen && <Envelope onOpenComplete={handleOpenComplete} />}

      {isEnvelopeOpen && (
        <nav className="royal-topnav" aria-label="Primary invitation navigation">
          <a href="#invitation" className="topnav-brand">
            <CrescentStar size={20} />
            <span>{couple.monogram}</span>
          </a>
          <div className="topnav-links">
            <a href="#invitation" className="topnav-link">Invitation</a>
            <a href="#countdown" className="topnav-link">Countdown</a>
            <a href="#details" className="topnav-link">Details</a>
            <a href="#google-maps" className="topnav-link">Map</a>
            <a href="#invitation-card" className="topnav-link">Download</a>
          </div>
        </nav>
      )}

      <main aria-hidden={!isEnvelopeOpen}>
        {/* Main Islamic Invitation Section */}
        <header id="invitation" className="hero-section">
          <div className="hero-lanterns-bar" aria-hidden="true">
            <div className="hero-lantern-cluster">
              <HangingLantern height={138} delay="0s" />
              <HangingLantern className="hero-lantern-secondary" height={96} delay="-1.8s" />
            </div>
            <div className="hero-lantern-cluster">
              <HangingLantern className="hero-lantern-secondary" height={96} delay="-3.2s" />
              <HangingLantern height={138} delay="-1.1s" />
            </div>
          </div>

          <div className="hero-arch-frame">
            <CornerArabesque className="corner-ornament bl" flipY />
            <CornerArabesque className="corner-ornament br" flipX flipY />

            <div className="hero-crescent-wrap">
              <CrescentStar size={48} />
            </div>

            <p className="arabic-bismillah" lang="ar" dir="rtl">
              {islamicWording.arabicBismillah}
            </p>
            <p className="bismillah-translit">{islamicWording.transliteration}</p>

            <OrnamentalDivider />

            <p className="hero-blessing-text">{islamicWording.line1}</p>
            <p className="hero-blessing-text">{islamicWording.line2}</p>

            <div className="couple-names-lockup">
              <FloralFiligree />

              <h1 className="couple-name-gold" style={{ marginTop: '0.85rem' }}>
                {couple.brideName}
              </h1>

              <div className="couple-ampersand" aria-label="and">
                &amp;
              </div>

              <h2 className="couple-name-gold" style={{ marginBottom: '0.85rem' }}>
                {couple.groomName}
              </h2>

              <FloralFiligree />
            </div>

            <p className="hero-blessing-text">{islamicWording.closing1}</p>
            <p className="hero-blessing-text">{islamicWording.closing2}</p>
            <p className="hero-ameen">{islamicWording.ameen}</p>

            <div className="hero-date-pill">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Calendar size={15} color="#D4AF37" />
                {event.displayDate}
              </span>
              <span style={{ color: '#D4AF37' }}>&bull;</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <MapPin size={15} color="#D4AF37" />
                {event.venueName}, {event.venueCity}
              </span>
            </div>

            <div className="hero-actions">
              <a href="#details" className="btn-gold">
                Event Details
              </a>
              <a href="#invitation-card" className="btn-outline-gold">
                Download Card
              </a>
            </div>
          </div>
        </header>

        <Countdown />
        <EventDetails />
        <InvitationCard />
      </main>

      <Footer onReplayEnvelope={handleReplayEnvelope} />
      <MusicPlayer shouldStartSignal={audioStartSignal} />
    </div>
  );
}
