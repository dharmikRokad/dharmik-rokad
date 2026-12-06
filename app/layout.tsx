import type { Metadata } from "next";
import { Hanken_Grotesk, JetBrains_Mono, Young_Serif } from "next/font/google";
import "./globals.css";
import { SITE_META } from "@/content/site";
import { Loader } from "@/components/sections/Loader";
import { Navbar } from "@/components/sections/Navbar";
import { ThreadRail } from "@/components/motion/ThreadRail";
import { NeedleCursor } from "@/components/motion/NeedleCursor";
import { HotReload } from "@/components/motion/HotReload";

const youngSerif = Young_Serif({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display-family",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans-family",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono-family",
});

export const metadata: Metadata = {
  title: {
    default: SITE_META.title,
    template: `%s · ${SITE_META.name}`,
  },
  description: SITE_META.description,
  metadataBase: new URL(SITE_META.url),
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('woven-theme');
    var theme = (stored === 'light' || stored === 'dark')
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${youngSerif.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-bg text-ink antialiased"
      >
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Loader />
        <ThreadRail />
        <NeedleCursor />
        <HotReload />
        <Navbar />
        <div id="main-content" className="woven-shell">
          {children}
        </div>
      </body>
    </html>
  );
}
