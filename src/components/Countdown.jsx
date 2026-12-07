import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { OrnamentalDivider } from './IslamicDecorations';

/**
 * Computes live countdown phase and remaining time using Asia/Kolkata (+05:30) ISO timestamps.
 * - 'upcoming': before 19 Dec 2026 11:00 AM IST
 * - 'celebrating': between 11:00 AM and 4:00 PM IST on 19 Dec 2026
 * - 'completed': after 4:00 PM IST on 19 Dec 2026
 */
export function getCountdownState(startIso, endIso, nowMs = Date.now()) {
  const startMs = new Date(startIso).getTime();
  const endMs = new Date(endIso).getTime();

  if (Number.isNaN(startMs)) {
    return { phase: 'invalid', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  if (nowMs >= startMs) {
    if (!Number.isNaN(endMs) && nowMs <= endMs) {
      return { phase: 'celebrating', days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return { phase: 'completed', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor((startMs - nowMs) / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { phase: 'upcoming', days, hours, minutes, seconds };
}

function formatInTimezone(isoString, timezone) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: timezone,
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export default function Countdown() {
  const { countdown } = EVENT_CONFIG;
  const [state, setState] = useState(() =>
    getCountdownState(countdown.targetIso, countdown.endIso)
  );

  useEffect(() => {
    setState(getCountdownState(countdown.targetIso, countdown.endIso));
    const timer = window.setInterval(() => {
      setState(getCountdownState(countdown.targetIso, countdown.endIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [countdown.targetIso, countdown.endIso]);

  if (state.phase === 'invalid') return null;

  const pad = (n) => String(n).padStart(2, '0');
  const formattedTarget = formatInTimezone(countdown.targetIso, countdown.timezone);

  const units = [
    { label: 'Days', value: String(state.days).padStart(2, '0') },
    { label: 'Hours', value: pad(state.hours) },
    { label: 'Minutes', value: pad(state.minutes) },
    { label: 'Seconds', value: pad(state.seconds) },
  ];

  return (
    <section id="countdown" className="section-shell reveal-section">
      <div className="section-header">
        <span className="section-eyebrow">
          <Clock size={14} />
          <span>Countdown To Engagement</span>
        </span>
        <h2 className="section-heading-gold">Until The Blessed Moment</h2>
        <OrnamentalDivider />
        <p className="section-subtitle">
          Counting every second until our families gather in prayer, joy, and barakah.
        </p>
      </div>

      {state.phase === 'celebrating' ? (
        <div className="countdown-status-banner" role="status" aria-live="polite">
          {countdown.duringEventMessage}
        </div>
      ) : state.phase === 'completed' ? (
        <div className="countdown-status-banner" role="status" aria-live="polite">
          {countdown.afterEventMessage}
        </div>
      ) : (
        <div className="countdown-grid" role="timer" aria-live="off">
          {units.map((unit) => (
            <div key={unit.label} className="countdown-card">
              <span key={`${unit.label}-${unit.value}`} className="countdown-number">
                {unit.value}
              </span>
              <span className="countdown-label">{unit.label}</span>
            </div>
          ))}
        </div>
      )}

      <p className="countdown-tz-note">
        {formattedTarget} ({countdown.timezone})
      </p>
    </section>
  );
}
