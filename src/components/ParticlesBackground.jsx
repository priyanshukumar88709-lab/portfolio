import { useEffect, useRef } from 'react';

function drawHexagon(ctx, x, y, radius, rotation) {
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const angle = rotation + (Math.PI / 3) * i;
    const px = x + radius * Math.cos(angle);
    const py = y + radius * Math.sin(angle);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

export default function ParticlesBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationId;
    const hexCount = 26;
    const palette = [
      { stroke: 'rgba(99, 91, 255, 0.24)', fill: 'rgba(99, 91, 255, 0.045)' },
      { stroke: 'rgba(10, 37, 64, 0.14)', fill: 'rgba(255, 255, 255, 0.28)' },
      { stroke: 'rgba(56, 189, 248, 0.26)', fill: 'rgba(56, 189, 248, 0.04)' },
    ];
    let hexagons = [];

    const createHexagons = () => {
      hexagons = Array.from({ length: hexCount }, () => {
        const tone = palette[Math.floor(Math.random() * palette.length)];
        return {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 14 + 7,
          rotation: Math.PI / 6, // Pointy-top to match honeycomb grid
          speedX: (Math.random() - 0.5) * 0.28,
          speedY: (Math.random() - 0.5) * 0.28,
          spin: (Math.random() - 0.5) * 0.0022,
          tone,
        };
      });
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const h of hexagons) {
        if (!prefersReducedMotion) {
          h.x += h.speedX;
          h.y += h.speedY;
          h.rotation += h.spin;

          if (h.x < -h.r * 2) h.x = canvas.width + h.r * 2;
          if (h.x > canvas.width + h.r * 2) h.x = -h.r * 2;
          if (h.y < -h.r * 2) h.y = canvas.height + h.r * 2;
          if (h.y > canvas.height + h.r * 2) h.y = -h.r * 2;
        }

        drawHexagon(ctx, h.x, h.y, h.r, h.rotation);
        ctx.fillStyle = h.tone.fill;
        ctx.fill();
        ctx.strokeStyle = h.tone.stroke;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createHexagons();
      if (prefersReducedMotion) drawFrame();
    };

    resize();
    window.addEventListener('resize', resize);

    const animate = () => {
      drawFrame();
      animationId = requestAnimationFrame(animate);
    };

    if (!prefersReducedMotion) animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
