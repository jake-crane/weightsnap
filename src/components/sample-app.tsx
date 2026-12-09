"use client";

import { useMemo, useState } from "react";
import { subDays } from "date-fns";
import { OfflineContext, type Entry } from "@/components/offline-provider";
import { ScaleDial } from "@/components/scale-dial";
import { WeightChart } from "@/components/weight-chart";
import { WeightForm } from "@/components/weight-form";
import { dayToRecordedAt, localDateString } from "@/lib/dates";
import { toUnit } from "@/lib/units";
import styles from "./sample-app.module.css";

// Made-up weekly weigh-ins, the last one a week ago.
const WEIGHTS = [
  186.2, 185.4, 185.8, 184.1, 183.0, 183.4, 181.9, 180.6, 182.3, 180.9, 179.2,
  179.5, 177.6, 178.1, 176.8,
];
const NOTES: Record<number, string> = {
  0: "First weigh-in",
  6: "Started walking to work",
  8: "Back from a week away",
  13: "Big birthday dinner",
};
const GOAL = { targetWeight: 176, unit: "lbs" } as const;
// Filled in, ready to save. It takes the line past the goal.
const NEXT = { weight: "175.4", note: "Made it!" };

function sampleEntries(): Entry[] {
  const today = new Date();
  return WEIGHTS.map((weight, i) => ({
    id: `sample-${i}`,
    recordedAt: dayToRecordedAt(
      localDateString(subDays(today, (WEIGHTS.length - i) * 7)),
    ),
    weight,
    unit: "lbs",
    note: NOTES[i] ?? null,
  }));
}

// The dashboard's own form and graph, running on example entries that only
// live in this component. Nothing is stored or sent.
export function SampleApp({
  intro,
  children,
}: {
  intro: React.ReactNode;
  /** Shown on the face of the scale's dial. */
  children: React.ReactNode;
}) {
  const [entries, setEntries] = useState(sampleEntries);
  const last = entries[entries.length - 1];
  const saved = entries.length > WEIGHTS.length;

  const offlineState = useMemo(
    () => ({
      online: true,
      renderedAt: "",
      updating: false,
      pending: [],
      queueEntry: (entry: Pick<Entry, "weight" | "unit" | "recordedAt" | "note">) =>
        setEntries((current) => [
          ...current,
          {
            ...entry,
            id: `sample-${current.length}`,
            recordedAt: dayToRecordedAt(entry.recordedAt),
          },
        ]),
      discardPending: () => {},
    }),
    [],
  );

  return (
    <>
      <div className={styles.top}>
        {intro}
        <div>
          <section className={styles.app} aria-label="Try WeightSnap">
            <OfflineContext.Provider value={offlineState}>
              <WeightChart entries={entries} displayUnit="lbs" goal={GOAL} />
              <WeightForm defaultUnit="lbs" example={saved ? undefined : NEXT} />
            </OfflineContext.Provider>
          </section>
          <p className={styles.caption} role="status">
            {saved
              ? "Saved! Your own graph works exactly like this."
              : "This is the real app with example weights. Go on, press Save entry."}
          </p>
        </div>
      </div>
      <div className={styles.scale}>
        <ScaleDial reading={toUnit(last.weight, last.unit, "lbs")} />
        <div className={styles.face}>{children}</div>
      </div>
    </>
  );
}
