"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";
import { useCountryContext } from "@/context/CountryContext";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/countries", label: "Countries" },
  { href: "/search", label: "Search" },
  { href: "/favorites", label: "Favorites" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { countries, loading, error, favorites } = useCountryContext();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-950/95">
      <nav className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
          <span>
            Total Negara: {loading ? "..." : error ? "Error" : countries.length}
          </span>
          <span className="rounded-full bg-amber-100 px-2 py-1 text-xs text-amber-700 dark:border dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-200">
            Favorite: {favorites.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {navItems.map((item) => {
            const active = pathname === item.href;

            return (
              <motion.div key={item.href} whileHover={{ y: -1 }}>
                <Link
                  href={item.href}
                  className={`rounded-lg px-3 py-2 text-sm transition ${
                    active
                      ? "bg-blue-600 text-white dark:bg-sky-500 dark:text-slate-950"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/80"
                  }`}
                >
                  {item.label}
                </Link>
              </motion.div>
            );
          })}
          <motion.div whileHover={{ scale: 1.04 }}>
            <ThemeToggle />
          </motion.div>
        </div>
      </nav>
    </header>
  );
}
