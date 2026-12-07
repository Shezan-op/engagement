import React, { useMemo } from 'react';

export function CrescentStar({ className = '', size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="royalGoldCrescent" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8D5A3" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#A6831E" />
        </linearGradient>
      </defs>
      <path
        d="M35.5 10C22.5 10 12 20.5 12 33.5C12 46.5 22.5 57 35.5 57C43.1 57 49.8 53.4 54.1 47.8C52 48.6 49.7 49 47.3 49C35.5 49 26 39.5 26 27.7C26 20.7 29.3 14.5 34.5 10.6C34.8 10.4 35.2 10.2 35.5 10Z"
        fill="url(#royalGoldCrescent)"
      />
      <path
        d="M45 16L47.1 21.1L52.6 21.6L48.4 25.2L49.7 30.6L45 27.7L40.3 30.6L41.6 25.2L37.4 21.6L42.9 21.1L45 16Z"
        fill="#E8D5A3"
      />
    </svg>
  );
}

export function HangingLantern({ className = '', height = 130, delay = '0s' }) {
  return (
    <div className={`islamic-lantern-wrap ${className}`} style={{ '--lantern-delay': delay }} aria-hidden="true">
      <svg width={Math.round(height * 0.48)} height={height} viewBox="0 0 64 140" fill="none">
        <defs>
          <linearGradient id="royalLanternGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8D5A3" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9E7B1E" />
          </linearGradient>
          <radialGradient id="royalLanternFlame" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="42%" stopColor="#E8D5A3" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
        </defs>
        <line x1="32" y1="0" x2="32" y2="34" stroke="url(#royalLanternGold)" strokeWidth="1.6" />
        <circle cx="32" cy="14" r="2.2" fill="#D4AF37" />
        <circle cx="32" cy="26" r="2.2" fill="#D4AF37" />
        <circle cx="32" cy="38" r="4.5" stroke="url(#royalLanternGold)" strokeWidth="1.8" />
        <path
          d="M20 56C20 47 26 42 32 42C38 42 44 47 44 56H20Z"
          stroke="url(#royalLanternGold)"
          strokeWidth="1.8"
          fill="rgba(212,175,55,0.18)"
        />
        <path d="M16 58H48" stroke="url(#royalLanternGold)" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="32" cy="80" rx="18" ry="20" fill="url(#royalLanternFlame)" className="lantern-glow-pulse" />
        <path
          d="M18 58L14 78L20 104H44L50 78L46 58H18Z"
          stroke="url(#royalLanternGold)"
          strokeWidth="1.8"
          fill="rgba(6, 78, 59, 0.55)"
        />
        <path
          d="M24 104V75C24 68 27.5 64 32 64C36.5 64 40 68 40 75V104"
          stroke="#E8D5A3"
          strokeWidth="1.2"
          opacity="0.9"
        />
        <line x1="32" y1="64" x2="32" y2="104" stroke="#E8D5A3" strokeWidth="1" opacity="0.75" />
        <path d="M28 80L32 74L36 80L32 86Z" fill="#FAF9F3" opacity="0.95" />
        <path
          d="M22 104L32 118L42 104H22Z"
          stroke="url(#royalLanternGold)"
          strokeWidth="1.6"
          fill="rgba(212,175,55,0.2)"
        />
        <line x1="32" y1="118" x2="32" y2="132" stroke="url(#royalLanternGold)" strokeWidth="1.5" />
        <circle cx="32" cy="134" r="3" fill="#D4AF37" />
      </svg>
    </div>
  );
}

export function CornerArabesque({ className = '', flipX = false, flipY = false }) {
  const transform = `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`;
  return (
    <svg width="88" height="88" viewBox="0 0 100 100" fill="none" className={className} style={{ transform }} aria-hidden="true">
      <path d="M8 92V28C8 16.95 16.95 8 28 8H92" stroke="#D4AF37" strokeWidth="1.6" strokeOpacity="0.88" />
      <path d="M15 84V31C15 22.16 22.16 15 31 15H84" stroke="#E8D5A3" strokeWidth="1" strokeOpacity="0.75" />
      <path d="M8 46C22 46 28 38 28 24C28 16 34 8 46 8" stroke="#D4AF37" strokeWidth="1.3" strokeOpacity="0.8" />
      <path d="M18 32C24 32 32 24 32 18" stroke="#D4AF37" strokeWidth="1.2" />
      <circle cx="22" cy="22" r="3.2" fill="#D4AF37" />
      <path d="M38 14L41 18L38 22L35 18Z" fill="#E8D5A3" />
      <path d="M14 38L18 41L22 38L18 35Z" fill="#E8D5A3" />
    </svg>
  );
}

export function OrnamentalDivider({ className = '' }) {
  return (
    <div className={`ornamental-divider ${className}`} aria-hidden="true">
      <span className="ornamental-line" />
      <svg width="110" height="28" viewBox="0 0 110 28" fill="none">
        <path d="M8 14H36" stroke="#D4AF37" strokeWidth="1.1" opacity="0.8" />
        <path d="M74 14H102" stroke="#D4AF37" strokeWidth="1.1" opacity="0.8" />
        <path
          d="M55 3L61 9L69 14L61 19L55 25L49 19L41 14L49 9L55 3Z"
          stroke="#D4AF37"
          strokeWidth="1.4"
          fill="rgba(212, 175, 55, 0.18)"
        />
        <circle cx="55" cy="14" r="3.2" fill="#D4AF37" />
        <circle cx="34" cy="14" r="2" fill="#D4AF37" />
        <circle cx="76" cy="14" r="2" fill="#D4AF37" />
      </svg>
      <span className="ornamental-line" />
    </div>
  );
}

export function FloralFiligree({ className = '' }) {
  return (
    <svg width="220" height="36" viewBox="0 0 220 36" fill="none" className={className} aria-hidden="true">
      <path d="M10 18C42 18 54 6 78 6C94 6 102 18 110 18C118 18 126 6 142 6C166 6 178 18 210 18" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.85" />
      <path d="M10 18C42 18 54 30 78 30C94 30 102 18 110 18C118 18 126 30 142 30C166 30 178 18 210 18" stroke="#E8D5A3" strokeWidth="1" strokeOpacity="0.8" />
      <path d="M110 10L114 18L110 26L106 18Z" fill="#D4AF37" />
      <circle cx="78" cy="18" r="2.4" fill="#D4AF37" />
      <circle cx="142" cy="18" r="2.4" fill="#D4AF37" />
    </svg>
  );
}

export function FloatingGoldParticles({ count = 16 }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, idx) => {
      const seed = (idx * 41) % 100;
      const size = 2 + (idx % 4);
      return {
        id: idx,
        left: `${(seed * 1.01) % 97}%`,
        size: `${size}px`,
        dur: `${12 + (idx % 8) * 1.6}s`,
        delay: `-${(idx * 1.3) % 14}s`,
        drift: `${(idx % 2 === 0 ? 1 : -1) * (14 + (idx % 20))}px`,
        maxOp: (0.28 + (idx % 4) * 0.1).toFixed(2),
      };
    });
  }, [count]);

  return (
    <div className="ambient-particles-layer" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="ambient-particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            '--dur': p.dur,
            '--delay': p.delay,
            '--drift': p.drift,
            '--max-op': p.maxOp,
          }}
        />
      ))}
    </div>
  );
}

export function TwinklingStars() {
  const stars = [
    { top: '12%', left: '14%', delay: '0s', size: 14 },
    { top: '20%', left: '84%', delay: '1.1s', size: 12 },
    { top: '38%', left: '8%', delay: '2.2s', size: 10 },
    { top: '44%', left: '91%', delay: '0.7s', size: 15 },
    { top: '72%', left: '11%', delay: '1.7s', size: 12 },
    { top: '78%', left: '87%', delay: '2.8s', size: 13 },
  ];

  return (
    <>
      {stars.map((s, idx) => (
        <svg
          key={idx}
          className="floating-star"
          width={s.size}
          height={s.size}
          viewBox="0 0 24 24"
          fill="currentColor"
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          aria-hidden="true"
        >
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
        </svg>
      ))}
    </>
  );
}
import React, { useMemo } from 'react';

export function CrescentStar({ className = '', size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="royalGoldCrescent" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8D5A3" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#A6831E" />
        </linearGradient>
      </defs>
      <path
        d="M35.5 10C22.5 10 12 20.5 12 33.5C12 46.5 22.5 57 35.5 57C43.1 57 49.8 53.4 54.1 47.8C52 48.6 49.7 49 47.3 49C35.5 49 26 39.5 26 27.7C26 20.7 29.3 14.5 34.5 10.6C34.8 10.4 35.2 10.2 35.5 10Z"
        fill="url(#royalGoldCrescent)"
      />
      <path
        d="M45 16L47.1 21.1L52.6 21.6L48.4 25.2L49.7 30.6L45 27.7L40.3 30.6L41.6 25.2L37.4 21.6L42.9 21.1L45 16Z"
        fill="#E8D5A3"
      />
    </svg>
  );
}

export function HangingLantern({ className = '', height = 130, delay = '0s' }) {
  return (
    <div className={`islamic-lantern-wrap ${className}`} style={{ '--lantern-delay': delay }} aria-hidden="true">
      <svg width={Math.round(height * 0.48)} height={height} viewBox="0 0 64 140" fill="none">
        <defs>
          <linearGradient id="royalLanternGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8D5A3" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9E7B1E" />
          </linearGradient>
          <radialGradient id="royalLanternFlame" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="42%" stopColor="#E8D5A3" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
        </defs>
        <line x1="32" y1="0" x2="32" y2="34" stroke="url(#royalLanternGold)" strokeWidth="1.6" />
        <circle cx="32" cy="14" r="2.2" fill="#D4AF37" />
        <circle cx="32" cy="26" r="2.2" fill="#D4AF37" />
        <circle cx="32" cy="38" r="4.5" stroke="url(#royalLanternGold)" strokeWidth="1.8" />
        <path
          d="M20 56C20 47 26 42 32 42C38 42 44 47 44 56H20Z"
          stroke="url(#royalLanternGold)"
          strokeWidth="1.8"
          fill="rgba(212,175,55,0.18)"
        />
        <path d="M16 58H48" stroke="url(#royalLanternGold)" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="32" cy="80" rx="18" ry="20" fill="url(#royalLanternFlame)" className="lantern-glow-pulse" />
        <path
          d="M18 58L14 78L20 104H44L50 78L46 58H18Z"
          stroke="url(#royalLanternGold)"
          strokeWidth="1.8"
          fill="rgba(6, 78, 59, 0.55)"
        />
        <path
          d="M24 104V75C24 68 27.5 64 32 64C36.5 64 40 68 40 75V104"
          stroke="#E8D5A3"
          strokeWidth="1.2"
          opacity="0.9"
        />
        <line x1="32" y1="64" x2="32" y2="104" stroke="#E8D5A3" strokeWidth="1" opacity="0.75" />
        <path d="M28 80L32 74L36 80L32 86Z" fill="#FAF9F3" opacity="0.95" />
        <path
          d="M22 104L32 118L42 104H22Z"
          stroke="url(#royalLanternGold)"
          strokeWidth="1.6"
          fill="rgba(212,175,55,0.2)"
        />
        <line x1="32" y1="118" x2="32" y2="132" stroke="url(#royalLanternGold)" strokeWidth="1.5" />
        <circle cx="32" cy="134" r="3" fill="#D4AF37" />
      </svg>
    </div>
  );
}

export function CornerArabesque({ className = '', flipX = false, flipY = false }) {
  const transform = `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`;
  return (
    <svg width="88" height="88" viewBox="0 0 100 100" fill="none" className={className} style={{ transform }} aria-hidden="true">
      <path d="M8 92V28C8 16.95 16.95 8 28 8H92" stroke="#D4AF37" strokeWidth="1.6" strokeOpacity="0.88" />
      <path d="M15 84V31C15 22.16 22.16 15 31 15H84" stroke="#E8D5A3" strokeWidth="1" strokeOpacity="0.75" />
      <path d="M8 46C22 46 28 38 28 24C28 16 34 8 46 8" stroke="#D4AF37" strokeWidth="1.3" strokeOpacity="0.8" />
      <path d="M18 32C24 32 32 24 32 18" stroke="#D4AF37" strokeWidth="1.2" />
      <circle cx="22" cy="22" r="3.2" fill="#D4AF37" />
      <path d="M38 14L41 18L38 22L35 18Z" fill="#E8D5A3" />
      <path d="M14 38L18 41L22 38L18 35Z" fill="#E8D5A3" />
    </svg>
  );
}

export function OrnamentalDivider({ className = '' }) {
  return (
    <div className={`ornamental-divider ${className}`} aria-hidden="true">
      <span className="ornamental-line" />
      <svg width="110" height="28" viewBox="0 0 110 28" fill="none">
        <path d="M8 14H36" stroke="#D4AF37" strokeWidth="1.1" opacity="0.8" />
        <path d="M74 14H102" stroke="#D4AF37" strokeWidth="1.1" opacity="0.8" />
        <path
          d="M55 3L61 9L69 14L61 19L55 25L49 19L41 14L49 9L55 3Z"
          stroke="#D4AF37"
          strokeWidth="1.4"
          fill="rgba(212, 175, 55, 0.18)"
        />
        <circle cx="55" cy="14" r="3.2" fill="#D4AF37" />
        <circle cx="34" cy="14" r="2" fill="#D4AF37" />
        <circle cx="76" cy="14" r="2" fill="#D4AF37" />
      </svg>
      <span className="ornamental-line" />
    </div>
  );
}

export function FloralFiligree({ className = '' }) {
  return (
    <svg width="220" height="36" viewBox="0 0 220 36" fill="none" className={className} aria-hidden="true">
      <path d="M10 18C42 18 54 6 78 6C94 6 102 18 110 18C118 18 126 6 142 6C166 6 178 18 210 18" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.85" />
      <path d="M10 18C42 18 54 30 78 30C94 30 102 18 110 18C118 18 126 30 142 30C166 30 178 18 210 18" stroke="#E8D5A3" strokeWidth="1" strokeOpacity="0.8" />
      <path d="M110 10L114 18L110 26L106 18Z" fill="#D4AF37" />
      <circle cx="78" cy="18" r="2.4" fill="#D4AF37" />
      <circle cx="142" cy="18" r="2.4" fill="#D4AF37" />
    </svg>
  );
}

export function FloatingGoldParticles({ count = 16 }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, idx) => {
      const seed = (idx * 41) % 100;
      const size = 2 + (idx % 4);
      return {
        id: idx,
        left: `${(seed * 1.01) % 97}%`,
        size: `${size}px`,
        dur: `${12 + (idx % 8) * 1.6}s`,
        delay: `-${(idx * 1.3) % 14}s`,
        drift: `${(idx % 2 === 0 ? 1 : -1) * (14 + (idx % 20))}px`,
        maxOp: (0.28 + (idx % 4) * 0.1).toFixed(2),
      };
    });
  }, [count]);

  return (
    <div className="ambient-particles-layer" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="ambient-particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            '--dur': p.dur,
            '--delay': p.delay,
            '--drift': p.drift,
            '--max-op': p.maxOp,
          }}
        />
      ))}
    </div>
  );
}

