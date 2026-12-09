import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signIn } from "@/auth";
import { GitHubLogo, GoogleLogo } from "@/components/provider-logos";
import { ScaleDial } from "@/components/scale-dial";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Sign in to WeightSnap" };

export default async function LoginPage() {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <main className={styles.page}>
      <ScaleDial />
      <div className={styles.content}>
        <h1 className={styles.title}>WeightSnap</h1>
        <p className={styles.tagline}>Log your weight, watch the trend.</p>
        <div className={styles.providers}>
          <form
            action={async () => {
              "use server";
              await signIn("github", { redirectTo: "/dashboard" });
            }}
          >
            <button type="submit" className={styles.button}>
              <GitHubLogo />
              Continue with GitHub
            </button>
          </form>
          <form
            action={async () => {
              "use server";
              await signIn("google", { redirectTo: "/dashboard" });
            }}
          >
            <button type="submit" className={styles.button}>
              <GoogleLogo />
              Continue with Google
            </button>
          </form>
        </div>
        <p className={styles.hint}>
          Use either one. If they share an email, they open the same account.
        </p>
        <Link href="/" className={styles.about}>
          What is WeightSnap?
        </Link>
      </div>
    </main>
  );
}
