// This file was created using Claude

'use client';

import { useEffect, useRef, useState } from 'react';
import "./css/solar-system.modules.scss"

// planet name, 'colour, distance from Sun, dot size, years for one orbit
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
  const speedRef = useRef(0.5);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let time = 0; // in Earth years
    let last = null;
    let frame;

    // stop planet motion on user preferences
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

     // load the pictures from public/planets/
     const images = {};
     for (const name of ['Sun', ...planets.map((p) => p.name)]) {
       images[name] = new Image();
       images[name].src = `../../planets/${name.toLowerCase()}.png`;
     }
 
     // draw a picture, or a coloured dot if it picture has not loaded
     function body(name, x, y, radius, colour) {
        const img = images[name];
        if (!img.complete || !img.naturalWidth) {
            circle(x, y, radius, colour);
            return;
        }
        const width = radius * 2
        const height = width * (img.naturalHeight / img.naturalWidth);
        ctx.drawImage(img, x - width / 2, y - height / 2, width, height);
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

      body('Sun', 0, 0, 35, '#ffcc33'); // the Sun 

      // loop through the planets, assign their properties
      for (const p of planets) {
        ring(0, 0, p.distance, '#ffffff22');

        const angle = -(time / p.years) * Math.PI * 2;
        const x = Math.cos(angle) * p.distance;
        const y = Math.sin(angle) * p.distance;

        body(p.name, x, y, p.size, p.colour);


        if (p.name === 'Earth') {
          const m = -(time / 0.0748) * Math.PI * 2;
          circle(x + Math.cos(m) * 13, y + Math.sin(m) * 13, 2, '#dddddd');
        }

        ctx.fillStyle = '#eef1fa';
        ctx.font = '12px "VT323", monospace';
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
      <header>
        <h1>Welcome to Kay's world!</h1>
        <button className='headerOptions' onClick={togglePause}> 
            {paused ? 'Play' : 'Pause'}
        </button>
        {/* <label>
          Speed{' '}
          <input
            type="range"
            min="0"
            max="5"
            step="0.1"
            defaultValue="0.5"
            onChange={(e) => (speedRef.current = Number(e.target.value))}
          />
        </label> */}
      </header>
      <canvas ref={canvasRef}  aria-label="Planets orbiting the Sun" />
    </div>
  );
}