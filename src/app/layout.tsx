import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { profileData } from "@/data/projects";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neutral-950 text-neutral-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-100">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
