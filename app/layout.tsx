import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { buildSocial, HOME_OG_IMAGE, SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo";

// Changed: Added metadataBase plus default Open Graph and Twitter card metadata
export const metadata: Metadata = {
  metadataBase: new URL("https://wordpressorg-news-site.cosmic.site"),
  title: {
    default: "WordPress News",
    template: "%s · WordPress News",
  },
  description: SITE_DESCRIPTION,
  ...buildSocial({
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    path: "/",
    imageUrl: HOME_OG_IMAGE,
  }),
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
        {/* Changed: Added Cosmic website chat widget */}
        <Script src="https://www.cosmicjs.com/agent.js" data-key="pk_cefd3b5e582992b8f186cf5e555573e9" strategy="afterInteractive" />
      </body>
    </html>
  );
}