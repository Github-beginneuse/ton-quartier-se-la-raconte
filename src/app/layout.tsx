import "~/styles/globals.css";

import { type Metadata } from "next";
import { Geist } from "next/font/google";

import { ThemeProvider } from "~/components/ThemeProvider";
import { SiteFooter } from "~/components/site/site-footer";
import { SiteHeader } from "~/components/site/site-header";
import { TRPCReactProvider } from "~/trpc/react";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "Ton quartier se la raconte",
    template: "%s | Ton quartier se la raconte",
  },
  description:
    "Balades à pied commentées pour découvrir l'histoire de votre quartier : parcours courts, lieux, anecdotes et sources citées. D'abord à Lyon 3e et 7e.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Ton quartier se la raconte",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ton-quartier-se-la-raconte",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${geist.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <TRPCReactProvider>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "WebSite",
                  name: "ton-quartier-se-la-raconte",
                  url:
                    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
                }),
              }}
            />
            <SiteHeader />
            {children}
            <SiteFooter />
          </TRPCReactProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
