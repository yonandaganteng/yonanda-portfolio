import type { Metadata } from "next";
import {
  Geist,
  Instrument_Serif,
  JetBrains_Mono,
  Recursive,
  Syne,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { profileData } from "@/data/projects";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const syneDisplay = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const recursiveVariable = Recursive({
  variable: "--font-variable",
  weight: "variable",
  axes: ["slnt"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${profileData.name} — ${profileData.shortTitle}`,
    template: `%s | ${profileData.name}`,
  },
  description: profileData.hero.subheadline,
  authors: [{ name: profileData.name }],
  creator: profileData.name,
  keywords: [
    profileData.name,
    "Software Engineering",
    "TRPL",
    "Project Manager",
    "System Analyst",
    "Quality Assurance",
    "Fullstack Web",
    "UI/UX Design",
    "Resolume Arena",
    "vMix Live Production",
  ],
  openGraph: {
    title: `${profileData.name} — ${profileData.shortTitle}`,
    description: profileData.hero.subheadline,
    type: "website",
    locale: "id_ID",
    siteName: `${profileData.name} Portfolio`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${syneDisplay.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${recursiveVariable.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neutral-950 text-neutral-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-100">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
