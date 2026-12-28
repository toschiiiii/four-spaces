// Monochrome night sky for dark mode: twinkling stars, a soft moonlit glow and a rare shooting star.
// Pure CSS (box-shadows + keyframes), no canvas and no libraries, so it stays light on resources.
// Rendered on the server with seeded positions, so server and client always match.

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function starShadows(count: number, seed: number, blur: number, spread: number, alphaMin: number): string {
  const rand = mulberry32(seed);
  const parts: string[] = [];
  for (let i = 0; i < count; i++) {
    const x = (rand() * 100).toFixed(2);
    const y = (rand() * 100).toFixed(2);
    const alpha = (alphaMin + rand() * (1 - alphaMin)).toFixed(2);
    parts.push(`${x}vw ${y}vh ${blur}px ${spread}px rgba(255,255,255,${alpha})`);
  }
  return parts.join(',');
}

const LAYERS = [
  { size: 2, shadow: starShadows(150, 11, 0, 0, 0.55), className: 'sky-twinkle-a' },
  { size: 2, shadow: starShadows(100, 23, 0, 0, 0.55), className: 'sky-twinkle-b' },
  { size: 3, shadow: starShadows(42, 37, 2, 0, 0.7), className: 'sky-twinkle-c' },
  { size: 4, shadow: starShadows(16, 53, 7, 1, 0.85), className: 'sky-twinkle-a' },
];

export function NightSky() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden dark:block">
      <div className="sky-glow absolute inset-0" />
      {LAYERS.map((layer, i) => (
        <div
          key={i}
          className={`absolute left-0 top-0 rounded-full ${layer.className}`}
          style={{ width: layer.size, height: layer.size, boxShadow: layer.shadow }}
        />
      ))}
      <div className="sky-shooting-star absolute" />
    </div>
  );
}

// Light mode counterpart: soft drifting light, a faint dot grid and a slow shimmer.
export function DaySky() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden dark:hidden">
      <div className="day-grid absolute inset-0" />
      <div className="day-orb day-orb-a absolute" />
      <div className="day-orb day-orb-b absolute" />
      <div className="day-orb day-orb-c absolute" />
      <div className="day-shimmer absolute inset-0" />
    </div>
  );
}
