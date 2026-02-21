"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCountryContext, type CountryItem } from "@/context/CountryContext";

type CountryCardProps = {
  country: CountryItem;
};

export default function CountryCard({ country }: CountryCardProps) {
  const { isFavorite, toggleFavorite } = useCountryContext();
  const active = isFavorite(country.cca3);
  const flag = country.flags.svg || country.flags.png || "";
  const detailHref = `/countries/${encodeURIComponent(country.name.common)}`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900"
    >
      <Link href={detailHref} className="absolute inset-0 z-10" aria-label={`Open ${country.name.common} details`}>
        <span className="sr-only">Open {country.name.common}</span>
      </Link>

      <div className="relative h-44 w-full bg-slate-100 dark:bg-slate-800">
        {flag ? (
          <Image
            src={flag}
            alt={country.flags.alt || `Bendera ${country.name.common}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-500 dark:text-slate-300">
            Bendera tidak tersedia
          </div>
        )}
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 text-lg font-semibold text-slate-900 transition group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-sky-400">
            {country.name.common}
          </h3>
          <button
            type="button"
            onClick={() => toggleFavorite(country.cca3)}
            className={`relative z-20 rounded-full p-1.5 transition ${
              active
                ? "bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300"
                : "bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
            aria-label={`${active ? "Remove from" : "Add to"} favorite`}
          >
            <svg
              viewBox="0 0 24 24"
              className={`h-5 w-5 ${active ? "fill-current" : "fill-none stroke-current"}`}
              strokeWidth={1.8}
            >
              <path d="m12 3 2.9 5.88 6.5.95-4.7 4.58 1.1 6.47L12 17.8 6.2 20.88l1.1-6.47-4.7-4.58 6.5-.95z" />
            </svg>
          </button>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          <span className="font-medium text-slate-800 dark:text-slate-100">
            Populasi:
          </span>{" "}
          {country.population.toLocaleString("id-ID")}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          <span className="font-medium text-slate-800 dark:text-slate-100">
            Region:
          </span>{" "}
          {country.region}
        </p>
      </div>
    </motion.article>
  );
}
