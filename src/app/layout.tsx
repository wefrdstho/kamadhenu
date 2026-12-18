import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AssetNote } from "@/components/layout/asset-note";
import { metadataOrigin } from "@/data/site";
import "./globals.css";
import "./content.css";

export const metadata: Metadata = {
  metadataBase: new URL(metadataOrigin),
  title: "Kamadhenu Photography Studio — Design Demo",
  description: "Stories beyond the frame. A cinematic photography studio design preview with clearly labelled stock imagery and illustrative content.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Kamadhenu Photography Studio — Design Demo",
    description: "A photography and cinema design concept. Stock imagery; not studio work.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body id="top">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        {children}
        <AssetNote />
        <Footer />
      </body>
    </html>
  );
}

