'use client';

import { useEffect, useRef, useState } from 'react';
import "./css/solar-system.modules.scss"

// distance from Sun, dot size, years for one orbit
const planets = [
  { name: 'Mercury', colour: '#b5b0aa', distance: 40,  size: 3,  years: 0.24 },
  { name: 'Venus',   colour: '#e8c47a', distance: 62,  size: 5,  years: 0.62 },
  { name: 'Earth',   colour: '#4f9dff', distance: 88,  size: 6,  years: 1 },
  { name: 'Mars',    colour: '#e0633f', distance: 114, size: 4,  years: 1.88 },
  { name: 'Jupiter', colour: '#d9a675', distance: 150, size: 13, years: 11.86 },
  { name: 'Saturn',  colour: '#ead9a0', distance: 192, size: 11, years: 29.46 },
  { name: 'Uranus',  colour: '#8fe0e0', distance: 228, size: 8,  years: 84 },
  { name: 'Neptune', colour: '#6c7cff', distance: 260, size: 8,  years: 164.8 },
];

export default function SolarSystem() {
  const canvasRef = useRef(null);
  const speedRef = useRef(1);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let time = 0; // in Earth years
    let last = null;
    let frame;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pausedRef.current = true;
      setPaused(true);
    }

    function circle(x, y, radius, colour) {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = colour;
      ctx.fill();
    }

    function ring(x, y, radius, colour) {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.strokeStyle = colour;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    function draw(now) {
      const seconds = last === null ? 0 : Math.min((now - last) / 1000, 0.1);
      last = now;
      if (!pausedRef.current) time += (seconds * speedRef.current) / 10;

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const scale = Math.min(w, h) / 580;
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, (dpr * w) / 2, (dpr * h) / 2);

      circle(0, 0, 20, '#ffcc33'); // the Sun

      for (const p of planets) {
        ring(0, 0, p.distance, '#ffffff22');

        const angle = -(time / p.years) * Math.PI * 2;
        const x = Math.cos(angle) * p.distance;
        const y = Math.sin(angle) * p.distance;

        circle(x, y, p.size, p.colour);
        if (p.name === 'Saturn') ring(x, y, p.size + 5, p.colour);

        if (p.name === 'Earth') {
          const m = -(time / 0.0748) * Math.PI * 2;
          circle(x + Math.cos(m) * 13, y + Math.sin(m) * 13, 2, '#dddddd');
        }

        ctx.fillStyle = '#eef1fa';
        ctx.font = '11px system-ui, sans-serif';
        ctx.fillText(p.name, x + p.size + 3, y - p.size);
      }

      frame = requestAnimationFrame(draw);
    }

    frame = requestAnimationFrame(draw);

    // stop the animation when you leave the page
    return () => cancelAnimationFrame(frame);
  }, []);

  function togglePause() {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
  }

  return (
    <div id='solarHome'>
        <p>check3</p>
      <header>
        <p>check4</p>
        <h1>Solar system</h1>
        <button onClick={togglePause}>{paused ? 'Play' : 'Pause'}</button>
        <label>
          Speed{' '}
          <input
            type="range"
            min="0"
            max="5"
            step="0.1"
            defaultValue="1"
            onChange={(e) => (speedRef.current = Number(e.target.value))}
          />
        </label>
      </header>
      <p>check1</p>
      <canvas ref={canvasRef} style={{ flex: 1, minHeight: 0, width: '100%' }} aria-label="Planets orbiting the Sun" />
      <p>check2</p>
    </div>
  );
}