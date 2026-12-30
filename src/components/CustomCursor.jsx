import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);

    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-[9998]"
      style={{
        transform: `translate(${pos.x - 40}px, ${pos.y - 40}px)`,
        transition: 'transform 80ms linear',
      }}
    >
      <div className="h-20 w-20 rounded-full bg-gradient-to-r from-[#635BFF] to-[#38BDF8] opacity-20 blur-2xl" />
    </div>
  );
}
