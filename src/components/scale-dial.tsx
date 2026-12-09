import styles from "./scale-dial.module.css";

// A bathroom scale's dial: 300 units around the full circle, zero at the top.
const UNITS = 300;
const RADIUS = 1000;

function ticks(length: number, include: (unit: number) => boolean) {
  let path = "";
  for (let unit = 0; unit < UNITS; unit++) {
    if (!include(unit)) continue;
    const angle = (unit / UNITS) * 2 * Math.PI;
    const point = (r: number) =>
      `${(r * Math.sin(angle)).toFixed(1)} ${(-r * Math.cos(angle)).toFixed(1)}`;
    path += `M${point(RADIUS - 14)}L${point(RADIUS - 14 - length)}`;
  }
  return path;
}

const MINOR = ticks(26, (unit) => unit % 5 !== 0);
const MIDDLE = ticks(42, (unit) => unit % 10 === 5);
const MAJOR = ticks(58, (unit) => unit % 10 === 0);
const LABELS = Array.from({ length: UNITS / 10 }, (_, i) => i * 10);

// Decorative. Fills the nearest positioned ancestor, which should clip it.
// The dial turns to bring `reading` under the needle.
export function ScaleDial({ reading = 0 }: { reading?: number }) {
  return (
    <div className={styles.scale} aria-hidden="true">
      <svg className={styles.dial} viewBox="-1000 -1000 2000 2000">
        {/* Turned inside the SVG, so it's redrawn sharp at every angle. */}
        <g
          className={styles.markings}
          style={{ transform: `rotate(${(-reading / UNITS) * 360}deg)` }}
        >
          <circle r={RADIUS} className={styles.face} />
          <path d={MINOR} className={styles.minor} />
          <path d={MIDDLE} className={styles.middle} />
          <path d={MAJOR} className={styles.major} />
          {LABELS.map((unit) => (
            <text
              key={unit}
              y={-RADIUS + 122}
              transform={`rotate(${(unit / UNITS) * 360})`}
              className={styles.label}
            >
              {unit}
            </text>
          ))}
        </g>
      </svg>
      <div className={styles.needle} />
    </div>
  );
}
