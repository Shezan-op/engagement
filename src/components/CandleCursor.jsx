import React, { useEffect, useRef } from 'react';

export default function CandleCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches;

    if (prefersReduced || isCoarsePointer) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const pointer = { x: -200, y: -200, active: false };
    const smoothPos = { x: -200, y: -200 };
    const trail = [];
    const particles = [];
    let lastSpawnTime = 0;
    let rafId = 0;

    const spawnParticle = (x, y) => {
      if (particles.length > 22) return;
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.1;
      const speed = 0.32 + Math.random() * 0.58;
      particles.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: Math.cos(angle) * speed * 0.45,
        vy: Math.sin(angle) * speed - 0.24,
        radius: 1.1 + Math.random() * 1.7,
        life: 1,
        decay: 0.018 + Math.random() * 0.013,
        color: Math.random() > 0.4 ? '232, 213, 163' : '212, 175, 55',
      });
    };

    const handleMove = (e) => {
      const firstMove = !pointer.active;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      if (firstMove) {
        smoothPos.x = e.clientX;
        smoothPos.y = e.clientY;
      }
      const now = performance.now();
      if (now - lastSpawnTime > 40) {
        lastSpawnTime = now;
        trail.push({ x: e.clientX, y: e.clientY, life: 1 });
        if (trail.length > 12) trail.shift();
        spawnParticle(e.clientX, e.clientY);
      }
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        smoothPos.x += (pointer.x - smoothPos.x) * 0.2;
        smoothPos.y += (pointer.y - smoothPos.y) * 0.2;
        const flicker = 1 + Math.sin(time * 0.011) * 0.06 + Math.cos(time * 0.019) * 0.04;

        const outerRadius = 66 * flicker;
        const outerGrad = ctx.createRadialGradient(
          smoothPos.x,
          smoothPos.y,
          0,
          smoothPos.x,
          smoothPos.y,
          outerRadius
        );
        outerGrad.addColorStop(0, 'rgba(232, 213, 163, 0.22)');
        outerGrad.addColorStop(0.45, 'rgba(212, 175, 55, 0.1)');
        outerGrad.addColorStop(1, 'rgba(212, 175, 55, 0)');
        ctx.fillStyle = outerGrad;
        ctx.beginPath();
        ctx.arc(smoothPos.x, smoothPos.y, outerRadius, 0, Math.PI * 2);
        ctx.fill();

        const coreRadius = 14 * flicker;
        const coreGrad = ctx.createRadialGradient(
          smoothPos.x,
          smoothPos.y - 2,
          0,
          smoothPos.x,
          smoothPos.y,
          coreRadius
        );
        coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.5)');
        coreGrad.addColorStop(0.55, 'rgba(232, 213, 163, 0.22)');
        coreGrad.addColorStop(1, 'rgba(212, 175, 55, 0)');
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(smoothPos.x, smoothPos.y, coreRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        const node = trail[i];
        node.life -= 0.045;
        if (node.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        const r = 16 * node.life;
        const g = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, r);
        g.addColorStop(0, `rgba(232, 213, 163, ${0.15 * node.life})`);
        g.addColorStop(1, 'rgba(212, 175, 55, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx + Math.sin(time * 0.005 + i) * 0.12;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(${p.color}, ${p.life * 0.75})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * p.life, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="candle-cursor-canvas" aria-hidden="true" />;
}
