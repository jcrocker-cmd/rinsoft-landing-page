// Decorative animated starfield. Positions are generated deterministically with
// a seeded PRNG so server and client render identically (no hydration mismatch).
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20260608);
const STARS = Array.from({ length: 90 }, () => ({
  top: rand() * 100,
  left: rand() * 100,
  size: 1 + rand() * 2.2,
  delay: rand() * 6,
  duration: 3 + rand() * 5,
  bright: rand() > 0.82,
}));

export default function Starfield() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {STARS.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            background: s.bright ? "#a9c6ff" : "#ffffff",
            boxShadow: s.bright ? "0 0 6px 1px rgba(124,180,255,0.7)" : "none",
            opacity: 0.2,
            animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
