import type { Viewport } from "next";
import { Jost } from "next/font/google";
import { redirect } from "next/navigation";
import { auth, signIn } from "@/auth";
import { GitHubLogo, GoogleLogo } from "@/components/provider-logos";
import { ScaleDial } from "@/components/scale-dial";
import styles from "./page.module.css";

const jost = Jost({ subsets: ["latin"] });

// Match --housing in page.module.css, which runs to the top of the screen.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#2a78d6" },
    { media: "(prefers-color-scheme: dark)", color: "#163f73" },
  ],
};

export default async function Home() {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <main className={`${jost.className} ${styles.page}`}>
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
      </div>
    </main>
  );
}
