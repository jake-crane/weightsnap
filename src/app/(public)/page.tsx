import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { SampleChart } from "@/components/sample-chart";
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
          <div className={styles.intro}>
            <h1 className={styles.headline}>See where your weight is heading</h1>
            <p className={styles.summary}>
              Type in what your scale says. WeightSnap keeps every weigh-in and
              draws the chart.
            </p>
            <Link href="/login" className={styles.start}>
              Start your chart
            </Link>
          </div>
          <div className={styles.scale}>
            <SampleChart />
          </div>
        </div>

        <section className={styles.section}>
          <h2 className={styles.heading}>How it works</h2>
          <ol className={styles.steps}>
            <li>
              <h3>Step on your scale</h3>
              <p>
                Any scale will do. WeightSnap doesn&apos;t connect to it, so
                there&apos;s nothing to buy or pair.
              </p>
            </li>
            <li>
              <h3>Type in the number</h3>
              <p>
                Today&apos;s date is already filled in. Add a note if
                there&apos;s something you&apos;ll want to remember.
              </p>
            </li>
            <li>
              <h3>Check the chart</h3>
              <p>
                Each weigh-in joins the line. Set a goal weight and it shows up
                as a dashed line to aim for.
              </p>
            </li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.heading}>Good to know</h2>
          <dl className={styles.facts}>
            <div>
              <dt>It works on your phone</dt>
              <dd>
                Use it in the browser, or add it to your home screen and it
                opens full screen like any other app.
              </dd>
            </div>
            <div>
              <dt>You can log without a connection</dt>
              <dd>
                Once you&apos;ve signed in on a device, it opens offline too.
                New weigh-ins wait there and upload when you open the app back
                online.
              </dd>
            </div>
            <div>
              <dt>Pounds or kilograms</dt>
              <dd>
                Switch whenever you like. Everything you&apos;ve already logged
                is converted.
              </dd>
            </div>
            <div>
              <dt>There&apos;s no feed and no sharing</dt>
              <dd>
                Your chart appears on your own dashboard, after you sign in.
                There are no public profiles.
              </dd>
            </div>
            <div>
              <dt>No new password</dt>
              <dd>Sign in with the Google or GitHub account you already have.</dd>
            </div>
          </dl>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>Your first weigh-in is the first dot on the chart.</p>
        <Link href="/login" className={styles.start}>
          Start your chart
        </Link>
      </footer>
    </>
  );
}
