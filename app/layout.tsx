import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI for Humans",
  description:
    "Friendly daily AI briefings that make cutting-edge breakthroughs feel like story time.",
  metadataBase: new URL("https://agentic-af47c596.vercel.app"),
  openGraph: {
    title: "AI for Humans",
    description:
      "Daily kid-friendly explainers on the latest AI news, published every morning at 10:00.",
    type: "website",
    url: "https://agentic-af47c596.vercel.app"
  },
  twitter: {
    card: "summary_large_image",
    title: "AI for Humans",
    description:
      "Understand AI breakthroughs like a bedtime story—fresh every day at 10:00."
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
