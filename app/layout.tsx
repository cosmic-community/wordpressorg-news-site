import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "WordPress News",
    template: "%s · WordPress News",
  },
  description: "The latest WordPress news, migrated from WordPress.org News to Cosmic.",
  other: {
    "agent-link": "/agent.txt",
  },
};

export const revalidate = 60;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="agent" href="https://wordpressorg-news-site.cosmic.site/agent.txt" />
              <script defer src="https://insights.cosmicinsights.dev/script.js" data-project="6b353a67d415d7a7bfa06e0b"></script>
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}