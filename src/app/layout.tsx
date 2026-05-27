import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm-plex",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "A-Q Auto Mechanic | Expert Auto Repair Calgary NE",
  description:
    "Full-service auto repair in Calgary NE. Specialists in radiators, cooling systems, AC, brakes, alignment, fuel injection, mufflers, and emissions. All makes & models. Call +1 (403) 264-2886.",
  keywords:
    "auto repair Calgary, mechanic Calgary NE, radiator repair, cooling system, AC repair, brake service, wheel alignment, fuel injection, emissions repair, head gasket repair",
  openGraph: {
    title: "A-Q Auto Mechanic | Expert Auto Repair Calgary NE",
    description:
      "Specialists in the repairs others won't touch. Full-service auto repair serving all makes & models in Calgary NE.",
    url: "https://mudalideco.github.io/haclab-aq-auto/",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${ibmPlexSans.variable}`}>
      <body style={{ fontFamily: "var(--font-ibm-plex, 'IBM Plex Sans', sans-serif)" }}>
        {children}
      </body>
    </html>
  );
}
