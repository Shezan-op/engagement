import React from 'react';
import {
  Calendar,
  CalendarPlus,
  Clock,
  Compass,
  ExternalLink,
  HeartHandshake,
  MapPin,
  UserCheck,
} from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { OrnamentalDivider } from './IslamicDecorations';

function downloadCalendarInvite() {
  const { couple, event } = EVENT_CONFIG;
  const dtStartUtc = '20261219T053000Z';
  const dtEndUtc = '20261219T103000Z';
  const summary = `${event.title}: ${couple.groomName} & ${couple.brideName}`;
  const location = `${event.venueName}, ${event.fullAddress}`;
  const description = `Bismillah-ir-Rahman-ir-Raheem. Join us in celebrating the engagement ceremony of ${couple.groomName} & ${couple.brideName}.`;

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Islamic Engagement//Invitation//EN',
    'BEGIN:VEVENT',
    `UID:engagement-20261219-${couple.monogram.replace(/\W+/g, '')}@invitation`,
    `DTSTAMP:${dtStartUtc}`,
    `DTSTART:${dtStartUtc}`,
    `DTEND:${dtEndUtc}`,
    `SUMMARY:${summary}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Humera-Mohamed-Tajammul-Engagement.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function EventDetails() {
  const { couple, event } = EVENT_CONFIG;
  const fullQuery = `${event.venueName}, ${event.fullAddress}`;
  const encodedQuery = encodeURIComponent(fullQuery);

  const embedUrl = `https://maps.google.com/maps?q=${encodedQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  const viewLocationUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`;

  const infoCards = [
    {
      kicker: 'Event',
      value: event.title,
      sub: 'With blessings of Almighty Allah',
      Icon: HeartHandshake,
    },
    {
      kicker: 'Bride & Groom',
      value: `${couple.groomName} & ${couple.brideName}`,
      sub: `Groom: ${couple.groomName} • Bride: ${couple.brideName}`,
      Icon: UserCheck,
    },
    {
      kicker: 'Date',
      value: event.displayDate,
      sub: 'Save the blessed date',
      Icon: Calendar,
    },
    {
      kicker: 'Time',
      value: event.displayTime,
      sub: 'Indian Standard Time (IST)',
      Icon: Clock,
    },
    {
      kicker: 'Venue',
      value: event.venueName,
      sub: `${event.venueCity}, Tamil Nadu`,
      Icon: MapPin,
    },
    {
      kicker: 'Address',
      value: 'Korukkupet, Old Washermanpet',
      sub: event.fullAddress,
      Icon: Compass,
    },
  ];

  return (
    <section id="details" className="section-shell reveal-section">
      <div className="section-header">
        <span className="section-eyebrow">Ceremony Schedule</span>
        <h2 className="section-heading-gold">Event Details &amp; Venue</h2>
        <OrnamentalDivider />
        <p className="section-subtitle">
          Join our families in celebrating the engagement ceremony of {couple.groomName} &amp;{' '}
          {couple.brideName}.
        </p>

        <div style={{ marginTop: '1.35rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.85rem' }}>
          <a href="#google-maps" className="btn-gold">
            <MapPin size={16} />
            <span>View Location</span>
          </a>
          <button type="button" className="btn-outline-gold" onClick={downloadCalendarInvite}>
            <CalendarPlus size={16} />
            <span>Add to Calendar</span>
          </button>
        </div>
      </div>

      {/* Event Information Cards */}
      <div className="details-grid">
        {infoCards.map(({ kicker, value, sub, Icon }) => (
          <article key={kicker} className="ivory-royal-card detail-card">
            <div className="detail-icon-ring" aria-hidden="true">
              <Icon size={24} />
            </div>
            <p className="detail-kicker">{kicker}</p>
            <h3 className="detail-value">{value}</h3>
            <p className="detail-sub">{sub}</p>
          </article>
        ))}
      </div>

      {/* Google Maps Integration */}
      <div id="google-maps" className="ivory-royal-card maps-panel">
        <div className="maps-layout">
          <div className="map-frame-wrap">
            <iframe
              title={`Google Maps location for ${event.venueName}`}
              src={embedUrl}
              className="map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="map-info-panel">
            <div className="detail-kicker" style={{ marginBottom: '0.45rem' }}>
              Google Maps Location
            </div>

            <h3
              style={{
                margin: '0 0 0.65rem',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)',
                letterSpacing: '0.08em',
                color: '#064E3B',
              }}
            >
              {event.venueName}
            </h3>

            <p style={{ margin: '0 0 1rem', lineHeight: 1.7, color: '#047857', fontSize: '1rem' }}>
              {event.fullAddress}
            </p>

            <div
              style={{
                padding: '0.85rem 1rem',
                borderRadius: '12px',
                border: '1px solid rgba(212, 175, 55, 0.55)',
                background: '#FAF9F3',
                marginBottom: '1.35rem',
                fontSize: '0.92rem',
                color: '#064E3B',
              }}
            >
              <strong style={{ color: '#064E3B' }}>{event.displayDate}</strong> &bull;{' '}
              {event.displayTime} (IST)
            </div>

            <div className="maps-btn-group">
              <a
                href={viewLocationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold"
              >
                <MapPin size={16} />
                <span>View Location on Google Maps</span>
                <ExternalLink size={14} />
              </a>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                <Compass size={16} />
                <span>Get Directions</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
