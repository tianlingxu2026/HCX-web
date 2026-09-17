import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-instrument-sans",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  title: {
    default: "HCX — Where Science Takes Shape.",
    template: "%s — HCX",
  },
  description:
    "HCX is an exhibition and brand experience company for biotech, healthcare and technology brands — from Asia-Pacific to the world.",
  keywords: [
    "HCX",
    "exhibition design",
    "biotech exhibitions",
    "MedTech booth",
    "pharmaceutical congress",
    "Shanghai",
    "Singapore",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${instrumentSerif.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-offwhite font-sans text-charcoal">{children}</body>
    </html>
  );
}
