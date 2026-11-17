import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Faizzuddin | Full-Stack Software Engineer & Solutions Developer",
  description:
    "Portfolio Faizzuddin - Pembangun perisian Full-Stack berpengalaman dalam Laravel, Next.js, sistem SaaS, sistem tempahan, ERP/POS, dan integrasi perniagaan.",
  keywords: [
    "Faizzuddin",
    "Full-Stack Developer Malaysia",
    "Laravel Developer",
    "Next.js Developer",
    "SaaS Developer",
    "Billplz Integration",
    "Web Developer Malaysia",
  ],
  authors: [{ name: "Faizzuddin" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ms" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth dark`}>
      <body className="min-h-screen bg-neutral-950 text-neutral-100 antialiased selection:bg-indigo-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
