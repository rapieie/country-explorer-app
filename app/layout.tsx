import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";
import { CountryProvider } from "@/context/CountryContext";

export const metadata: Metadata = {
  title: "Country Explorer App",
  description: "Modern country explorer with SSG, SSR, and CSR in Next.js",
};

const themeInitScript = `
  (function () {
    try {
      var themeKey = "country-explorer-theme";
      var saved = localStorage.getItem(themeKey);
      var preferDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      var theme = saved || (preferDark ? "dark" : "light");
      if (theme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-32 -left-20 h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl dark:bg-cyan-500/10" />
          <div className="absolute top-1/2 -right-24 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl dark:bg-indigo-500/10" />
        </div>
        <CountryProvider>
          <Navbar />
          <main className="mx-auto w-full max-w-6xl px-4 py-8">
            <PageTransition>{children}</PageTransition>
          </main>
        </CountryProvider>
      </body>
    </html>
  );
}
