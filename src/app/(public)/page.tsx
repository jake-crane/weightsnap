import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { SampleApp } from "@/components/sample-app";
import styles from "./page.module.css";

export default async function LandingPage() {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <>
      <main>
        <div className={styles.hero}>
          <header className={styles.header}>
            <span className={styles.name}>WeightSnap</span>
            <Link href="/login" className={styles.signIn}>
              Sign in
            </Link>
          </header>
          <SampleApp
            intro={
              <div className={styles.intro}>
                <h1 className={styles.headline}>
                  Step off the scale. Watch the line move.
                </h1>
                <p className={styles.summary}>
                  Log your weight in seconds and it lands on your graph right
                  away. Set a goal, then enjoy closing in on it.
                </p>
                <Link href="/login" className={styles.start}>
                  Start your graph
                </Link>
              </div>
            }
          >
            <h2 className={styles.heading}>Any scale will do</h2>
            <p className={styles.faceCopy}>
              No smart scale, no pairing, nothing to set up. Read the
              number, type it in, and you&apos;re done for the day.
            </p>
          </SampleApp>
        </div>

        <section className={styles.section}>
          <h2 className={styles.heading}>A joy to open every day</h2>
          <dl className={styles.facts}>
            <div>
              <dt>Your graph, instantly</dt>
              <dd>
                Once you&apos;ve signed in on a device, your graph is there the
                moment you open WeightSnap.
              </dd>
            </div>
            <div>
              <dt>No signal? Log it anyway</dt>
              <dd>
                It works offline too. New weigh-ins wait on your device and
                upload when you open the app back online.
              </dd>
            </div>
            <div>
              <dt>Right on your home screen</dt>
              <dd>
                Add it to your phone and it opens full screen, like any other
                app.
              </dd>
            </div>
            <div>
              <dt>Every bump has a story</dt>
              <dd>
                Add a note to a weigh-in and it shows up on the graph, so
                you&apos;ll remember the birthday dinner behind it.
              </dd>
            </div>
            <div>
              <dt>Fluent in pounds and kilograms</dt>
              <dd>
                Switch whenever you like. Everything you&apos;ve logged is
                converted on the spot.
              </dd>
            </div>
            <div>
              <dt>Just for you</dt>
              <dd>
                No feed, no followers, no public profiles. Sign in with the
                Google or GitHub account you already have.
              </dd>
            </div>
          </dl>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>Your graph starts with one number.</p>
        <Link href="/login" className={styles.start}>
          Start your graph
        </Link>
      </footer>
    </>
  );
}
