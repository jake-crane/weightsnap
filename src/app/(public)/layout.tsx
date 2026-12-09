import type { Viewport } from "next";
import { Jost } from "next/font/google";
import styles from "./layout.module.css";

const jost = Jost({ subsets: ["latin"] });

// Match --housing in layout.module.css, which runs to the top of the screen.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#2874d0" },
    { media: "(prefers-color-scheme: dark)", color: "#163f73" },
  ],
};

// The pages you see before signing in share the look of a bathroom scale.
export default function PublicLayout({ children }: LayoutProps<"/">) {
  return <div className={`${jost.className} ${styles.theme}`}>{children}</div>;
}
