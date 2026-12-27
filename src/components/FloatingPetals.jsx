import React, { useMemo } from 'react';

export default function FloatingPetals() {
  const petals = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${(i * 7.3 + 3) % 96}%`,
        delay: `${(i * 1.1) % 8}s`,
        duration: `${10 + (i % 6) * 2.2}s`,
        size: 8 + (i % 4) * 4,
        isSparkle: i % 3 === 0
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-10" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="absolute -top-6 animate-petal-fall opacity-60"
          style={{ left: p.left, animationDelay: p.delay, animationDuration: p.duration, width: p.size, height: p.size }}
        >
          {p.isSparkle ? (
            <span className="block w-full h-full rounded-full bg-amber-300 shadow-[0_0_10px_#F3D67B]" />
          ) : (
            <span className="block w-full h-full bg-gradient-to-br from-amber-200 via-amber-400 to-rose-300" style={{ borderRadius: '70% 0 70% 0' }} />
          )}
        </span>
      ))}
    </div>
  );
}
