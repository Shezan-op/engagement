import React, { useState } from 'react';
import { Check, Download, FileText, Image as ImageIcon } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import {
  CornerArabesque,
  CrescentStar,
  FloralFiligree,
  HangingLantern,
  OrnamentalDivider,
} from './IslamicDecorations';

function wrapCanvasText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawCanvasLantern(ctx, cx, topY, scale = 1) {
  ctx.save();
  ctx.translate(cx, topY);
  ctx.scale(scale, scale);

  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 42);
  ctx.stroke();

  const glow = ctx.createRadialGradient(0, 88, 2, 0, 88, 46);
  glow.addColorStop(0, 'rgba(255, 255, 255, 0.52)');
  glow.addColorStop(0.45, 'rgba(232, 213, 163, 0.25)');
  glow.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 88, 46, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(212, 175, 55, 0.2)';
  ctx.beginPath();
  ctx.arc(0, 56, 16, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(4, 120, 87, 0.55)';
  ctx.beginPath();
  ctx.moveTo(-18, 56);
  ctx.lineTo(-24, 84);
  ctx.lineTo(-14, 122);
  ctx.lineTo(14, 122);
  ctx.lineTo(24, 84);
  ctx.lineTo(18, 56);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FAF9F3';
  ctx.beginPath();
  ctx.moveTo(0, 72);
  ctx.lineTo(8, 88);
  ctx.lineTo(0, 104);
  ctx.lineTo(-8, 88);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-11, 122);
  ctx.lineTo(0, 142);
  ctx.lineTo(11, 122);
  ctx.stroke();

  ctx.restore();
}

function drawCanvasCorner(ctx, x, y, flipX, flipY) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);

  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 110);
  ctx.lineTo(0, 26);
  ctx.quadraticCurveTo(0, 0, 26, 0);
  ctx.lineTo(110, 0);
  ctx.stroke();

  ctx.strokeStyle = '#E8D5A3';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(12, 96);
  ctx.lineTo(12, 32);
  ctx.quadraticCurveTo(12, 12, 32, 12);
  ctx.lineTo(96, 12);
  ctx.stroke();

  ctx.fillStyle = '#D4AF37';
  ctx.beginPath();
  ctx.arc(24, 24, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

async function renderInvitationCanvas() {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const { couple, islamicWording, event } = EVENT_CONFIG;
  const W = 1200;
  const H = 1680;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Deep Emerald background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#047857');
  bg.addColorStop(0.28, '#064E3B');
  bg.addColorStop(1, '#04392B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const halo = ctx.createRadialGradient(W / 2, 380, 20, W / 2, 380, 560);
  halo.addColorStop(0, 'rgba(232, 213, 163, 0.16)');
  halo.addColorStop(1, 'rgba(6, 78, 59, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, W, H);

  // Geometric diamond lattice watermark
  ctx.save();
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.08)';
  ctx.lineWidth = 1.2;
  const step = 120;
  for (let gx = 0; gx <= W; gx += step) {
    for (let gy = 0; gy <= H; gy += step) {
      ctx.beginPath();
      ctx.moveTo(gx + 60, gy + 10);
      ctx.lineTo(gx + 110, gy + 60);
      ctx.lineTo(gx + 60, gy + 110);
      ctx.lineTo(gx + 10, gy + 60);
      ctx.closePath();
      ctx.stroke();
    }
  }
  ctx.restore();

  // Luxury gold double borders
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 5;
  ctx.strokeRect(42, 42, W - 84, H - 84);

  ctx.strokeStyle = 'rgba(232, 213, 163, 0.72)';
  ctx.lineWidth = 2;
  ctx.strokeRect(62, 62, W - 124, H - 124);

  drawCanvasCorner(ctx, 74, 74, false, false);
  drawCanvasCorner(ctx, W - 74, 74, true, false);
  drawCanvasCorner(ctx, 74, H - 74, false, true);
  drawCanvasCorner(ctx, W - 74, H - 74, true, true);

  drawCanvasLantern(ctx, 185, 62, 1.15);
  drawCanvasLantern(ctx, W - 185, 62, 1.15);

  // Crescent & star
  ctx.save();
  ctx.translate(W / 2, 182);
  ctx.fillStyle = '#D4AF37';
  ctx.beginPath();
  ctx.arc(0, 0, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#055A44';
  ctx.beginPath();
  ctx.arc(15, -6, 31, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#E8D5A3';
  ctx.beginPath();
  ctx.arc(24, -10, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.textAlign = 'center';

  // Arabic Bismillah
  ctx.fillStyle = '#E8D5A3';
  ctx.font = '700 54px Amiri, Georgia, serif';
  ctx.fillText(islamicWording.arabicBismillah, W / 2, 295);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'italic 30px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(islamicWording.transliteration, W / 2, 355);

  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(320, 398);
  ctx.lineTo(W - 320, 398);
  ctx.stroke();

  ctx.fillStyle = '#FAF9F3';
  ctx.font = '32px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(islamicWording.line1, W / 2, 465);
  ctx.fillText(islamicWording.line2, W / 2, 515);

  // Couple Names in Center
  ctx.fillStyle = '#E8D5A3';
  ctx.font = '700 72px Cinzel, Georgia, serif';
  ctx.fillText(couple.groomName, W / 2, 650);

  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(W / 2, 725, 36, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'italic 46px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('&', W / 2, 740);

  ctx.fillStyle = '#E8D5A3';
  ctx.font = '700 78px Cinzel, Georgia, serif';
  ctx.fillText(couple.brideName, W / 2, 850);

  ctx.strokeStyle = '#D4AF37';
  ctx.beginPath();
  ctx.moveTo(280, 910);
  ctx.lineTo(W - 280, 910);
  ctx.stroke();

  // Event Details Panel
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(145, 955, W - 290, 410, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#D4AF37';
  ctx.font = '700 28px Cinzel, Georgia, serif';
  ctx.fillText(event.title.toUpperCase(), W / 2, 1020);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 40px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(event.displayDate, W / 2, 1088);

  ctx.fillStyle = '#E8D5A3';
  ctx.font = '600 32px Cinzel, Georgia, serif';
  ctx.fillText(`${event.displayTime} (IST)`, W / 2, 1144);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 36px Cinzel, Georgia, serif';
  ctx.fillText(event.venueName, W / 2, 1218);

  ctx.fillStyle = '#FAF9F3';
  ctx.font = '27px Lora, Georgia, serif';
  const addrLines = wrapCanvasText(ctx, event.fullAddress, W - 380);
  addrLines.forEach((line, idx) => {
    ctx.fillText(line, W / 2, 1268 + idx * 38);
  });

  ctx.fillStyle = '#FAF9F3';
  ctx.font = 'italic 29px "Cormorant Garamond", Georgia, serif';
  const closeLines = wrapCanvasText(
    ctx,
    `${islamicWording.closing1} ${islamicWording.closing2}`,
    W - 240
  );
  closeLines.forEach((line, idx) => {
    ctx.fillText(line, W / 2, 1440 + idx * 38);
  });

  ctx.fillStyle = '#E8D5A3';
  ctx.font = '700 32px Cinzel, Georgia, serif';
  ctx.fillText(islamicWording.ameen, W / 2, 1578);

  return canvas;
}

export default function InvitationCard() {
  const { couple, islamicWording, event } = EVENT_CONFIG;
  const [busyMode, setBusyMode] = useState(''); // '' | 'png' | 'pdf'
  const [doneMode, setDoneMode] = useState('');

  const handleDownloadPng = async () => {
    if (busyMode) return;
    setBusyMode('png');
    try {
      const canvas = await renderInvitationCanvas();
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = 'HUMERA-MOHAMED-TAJAMMUL-Engagement-Invitation.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDoneMode('png');
      window.setTimeout(() => setDoneMode(''), 3000);
    } finally {
      setBusyMode('');
    }
  };

  const handleDownloadPdf = async () => {
    if (busyMode) return;
    setBusyMode('pdf');
    try {
      const [{ jsPDF }, canvas] = await Promise.all([
        import('jspdf'),
        renderInvitationCanvas(),
      ]);
      const imgData = canvas.toDataURL('image/png');
      // Match exact portrait aspect ratio (1200 x 1680 -> 150mm x 210mm A5-like portrait card)
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: [150, 210],
      });
      pdf.addImage(imgData, 'PNG', 0, 0, 150, 210);
      pdf.save('HUMERA-MOHAMED-TAJAMMUL-Engagement-Invitation.pdf');
      setDoneMode('pdf');
      window.setTimeout(() => setDoneMode(''), 3000);
    } finally {
      setBusyMode('');
    }
  };

  return (
    <section id="invitation-card" className="section-shell reveal-section">
      <div className="section-header">
        <span className="section-eyebrow">Digital Keepsake Card</span>
        <h2 className="section-heading-gold">Download The Invitation</h2>
        <OrnamentalDivider />
        <p className="section-subtitle">
          Save a high-resolution portrait invitation card in PNG or PDF format—ideal for keeping or
          sharing with family on WhatsApp.
        </p>
      </div>

      <div className="invitation-card-layout">
        {/* Live Portrait Card Preview */}
        <div className="portrait-card-preview" aria-label="Portrait downloadable invitation card preview">
          <CornerArabesque className="corner-ornament tl" />
          <CornerArabesque className="corner-ornament tr" flipX />
          <CornerArabesque className="corner-ornament bl" flipY />
          <CornerArabesque className="corner-ornament br" flipX flipY />

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: '-2.75rem',
              marginBottom: '-1.5rem',
              padding: '0 0.5rem',
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          >
            <HangingLantern height={84} delay="0s" />
            <HangingLantern height={84} delay="-1.6s" />
          </div>

          <div style={{ position: 'relative', zIndex: 2 }}>
            <CrescentStar size={38} />
            <p
              style={{
                margin: '0.5rem 0 0.25rem',
                fontFamily: 'var(--font-arabic)',
                fontSize: '1.55rem',
                color: '#E8D5A3',
              }}
              lang="ar"
              dir="rtl"
            >
              {islamicWording.arabicBismillah}
            </p>
            <p
              style={{
                margin: '0 0 0.75rem',
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '0.92rem',
                color: '#FFFFFF',
              }}
            >
              {islamicWording.transliteration}
            </p>

            <FloralFiligree />

            <h3
              style={{
                margin: '0.75rem 0 0.2rem',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.45rem, 3.2vw, 2rem)',
                letterSpacing: '0.1em',
                color: '#E8D5A3',
              }}
            >
              {couple.groomName}
            </h3>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '1.4rem',
                color: '#FFFFFF',
              }}
            >
              &amp;
            </div>
            <h3
              style={{
                margin: '0.2rem 0 1rem',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.25rem, 2.8vw, 1.7rem)',
                letterSpacing: '0.09em',
                color: '#E8D5A3',
              }}
            >
              {couple.brideName}
            </h3>

            <div
              style={{
                padding: '1rem',
                borderRadius: '14px',
                border: '1px solid rgba(212, 175, 55, 0.6)',
                background: 'rgba(255, 255, 255, 0.08)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.74rem',
                  letterSpacing: '0.18em',
                  color: '#D4AF37',
                  marginBottom: '0.35rem',
                  textTransform: 'uppercase',
                }}
              >
                {event.title}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  color: '#FFFFFF',
                }}
              >
                {event.displayDate}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.82rem',
                  color: '#E8D5A3',
                  marginTop: '0.25rem',
                }}
              >
                {event.displayTime} (IST)
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.92rem',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  marginTop: '0.55rem',
                }}
              >
                {event.venueName}
              </div>
              <div
                style={{
                  fontSize: '0.82rem',
                  lineHeight: 1.5,
                  color: '#FAF9F3',
                  marginTop: '0.25rem',
                }}
              >
                {event.fullAddress}
              </div>
            </div>
          </div>
        </div>

        {/* Download Actions Panel */}
        <div className="emerald-royal-card" style={{ padding: '2.35rem 1.75rem', textAlign: 'center' }}>
          <div
            className="detail-icon-ring"
            style={{ margin: '0 auto 1.15rem', background: 'rgba(212, 175, 55, 0.14)' }}
            aria-hidden="true"
          >
            <Download size={24} />
          </div>

          <h3
            style={{
              margin: '0 0 0.75rem',
              fontFamily: 'var(--font-display)',
              fontSize: '1.4rem',
              letterSpacing: '0.06em',
              color: '#E8D5A3',
            }}
          >
            Shareable Engagement E-Card
          </h3>

          <p style={{ margin: '0 0 1.75rem', lineHeight: 1.7, color: '#FAF9F3' }}>
            Download a crisp, portrait-format royal emerald &amp; gold invitation featuring the
            Bismillah, couple names, ceremony schedule, and complete venue address.
          </p>

          <div className="download-actions-stack">
            <button
              type="button"
              className="btn-gold"
              onClick={handleDownloadPng}
              disabled={Boolean(busyMode)}
              style={{ width: '100%', maxWidth: '330px' }}
            >
              {doneMode === 'png' ? <Check size={18} /> : <ImageIcon size={18} />}
              <span>
                {busyMode === 'png'
                  ? 'Preparing PNG...'
                  : doneMode === 'png'
                    ? 'PNG Downloaded'
                    : 'Download Invitation as PNG'}
              </span>
            </button>

            <button
              type="button"
              className="btn-outline-gold"
              onClick={handleDownloadPdf}
              disabled={Boolean(busyMode)}
              style={{ width: '100%', maxWidth: '330px' }}
            >
              {doneMode === 'pdf' ? <Check size={18} /> : <FileText size={18} />}
              <span>
                {busyMode === 'pdf'
                  ? 'Preparing PDF...'
                  : doneMode === 'pdf'
                    ? 'PDF Downloaded'
                    : 'Download Invitation as PDF'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
