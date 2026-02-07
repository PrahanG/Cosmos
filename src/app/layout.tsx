import type { Metadata } from "next";
import { Inter, Rubik_Glitch, Cinzel } from "next/font/google"; // Using Cinzel for cinematic feel
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const rubikGlitch = Rubik_Glitch({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-rubik-glitch",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
});

export const metadata: Metadata = {
  title: "COSMOS 2026 | Enter the Unknown",
  description: "Join us for the ultimate tech event of the year. GDGOC GRIET.",
};

import { ThemeProvider } from "@/context/ThemeContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${rubikGlitch.variable} ${cinzel.variable}`}>
      <body className="bg-upside-down-bg text-foreground font-sans antialiased overflow-x-hidden min-h-screen">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
