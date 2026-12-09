"use client";

import { useState } from "react";
import { ScaleDial } from "@/components/scale-dial";
import styles from "./sample-chart.module.css";

// Made-up weekly weigh-ins. Evenly spaced, so a slider step is a chart step.
const ENTRIES: { date: string; weight: number; note?: string }[] = [
  { date: "Jan 4", weight: 186.2, note: "First weigh-in" },
  { date: "Jan 11", weight: 185.4 },
  { date: "Jan 18", weight: 185.8, note: "Weighed in after dinner" },
  { date: "Jan 25", weight: 184.1 },
  { date: "Feb 1", weight: 183.0 },
  { date: "Feb 8", weight: 183.4 },
  { date: "Feb 15", weight: 181.9, note: "Started walking to work" },
  { date: "Feb 22", weight: 180.6 },
  { date: "Mar 1", weight: 182.3, note: "Back from a week away" },
  { date: "Mar 8", weight: 180.9 },
  { date: "Mar 15", weight: 179.2 },
  { date: "Mar 22", weight: 179.5 },
  { date: "Mar 29", weight: 177.6 },
  { date: "Apr 5", weight: 176.8 },
  { date: "Apr 12", weight: 177.1, note: "Big birthday dinner" },
  { date: "Apr 19", weight: 175.4, note: "Before breakfast" },
];
const GOAL = 170;
const LAST = ENTRIES.length - 1;

const [MIN, MAX] = [168, 188];
const GRID = [175, 180, 185];
const DATE_LABELS = [0, 5, 10, 15];

// Positions are percentages, so the chart stretches without distorting text.
const x = (index: number) => (index / LAST) * 100;
const y = (weight: number) => ((MAX - weight) / (MAX - MIN)) * 100;
const LINE = ENTRIES.map((e, i) => `${x(i)},${y(e.weight)}`).join(" ");

// A working miniature of the dashboard chart. Moving along it turns the
// scale's dial behind it to each weigh-in.
export function SampleChart() {
  const [selected, setSelected] = useState(LAST);
  const entry = ENTRIES[selected];

  return (
    <>
      <ScaleDial reading={entry.weight} />
      <div className={styles.sample}>
        <p className={styles.reading}>
          <span className={styles.weight}>{entry.weight.toFixed(1)} lbs</span>
          <span className={styles.details}>
            {entry.date}
            {entry.note && `, “${entry.note}”`}
          </span>
        </p>

        <div className={styles.chart}>
          {GRID.map((weight) => (
            <div key={weight} className={styles.grid} style={{ top: `${y(weight)}%` }}>
              <span>{weight}</span>
            </div>
          ))}
          <div className={styles.goal} style={{ top: `${y(GOAL)}%` }}>
            <span>Goal: {GOAL} lbs</span>
          </div>
          <svg
            className={styles.line}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline points={LINE} vectorEffect="non-scaling-stroke" />
          </svg>
          <div className={styles.cursor} style={{ left: `${x(selected)}%` }} />
          {ENTRIES.map((e, i) => (
            <div
              key={e.date}
              className={i === selected ? styles.selectedDot : styles.dot}
              style={{ left: `${x(i)}%`, top: `${y(e.weight)}%` }}
            />
          ))}
          <input
            type="range"
            className={styles.slider}
            min={0}
            max={LAST}
            value={selected}
            onChange={(event) => setSelected(Number(event.target.value))}
            // A mouse only has to pass over the chart. Touch drags the slider.
            onPointerMove={(event) => {
              if (event.pointerType !== "mouse") return;
              const box = event.currentTarget.parentElement!.getBoundingClientRect();
              const index = Math.round(((event.clientX - box.left) / box.width) * LAST);
              setSelected(Math.min(LAST, Math.max(0, index)));
            }}
            aria-label="Sample weigh-ins"
            aria-valuetext={`${entry.date}: ${entry.weight.toFixed(1)} lbs${entry.note ? `, ${entry.note}` : ""}`}
          />
        </div>
        <div className={styles.dates} aria-hidden="true">
          {DATE_LABELS.map((i) => (
            <span key={i} style={{ left: `${x(i)}%` }}>
              {ENTRIES[i].date}
            </span>
          ))}
        </div>
        <p className={styles.caption}>
          Sample data. Slide along the chart to see each weigh-in on the scale.
        </p>
      </div>
    </>
  );
}
