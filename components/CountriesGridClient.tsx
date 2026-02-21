"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CountryCard from "@/components/CountryCard";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import type { CountryItem } from "@/context/CountryContext";

type CountriesGridClientProps = {
  countries: CountryItem[];
};

const PAGE_SIZE = 12;

export default function CountriesGridClient({ countries }: CountriesGridClientProps) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredCountries = useMemo(() => {
    const search = query.trim().toLowerCase();

    return countries.filter((country) => {
      const matchSearch = country.name.common.toLowerCase().includes(search);
      const matchRegion = region === "All" || country.region === region;
      return matchSearch && matchRegion;
    });
  }, [countries, query, region]);

  const totalPages = Math.max(1, Math.ceil(filteredCountries.length / PAGE_SIZE));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedCountries = useMemo(() => {
    const start = (safeCurrentPage - 1) * PAGE_SIZE;
    return filteredCountries.slice(start, start + PAGE_SIZE);
  }, [filteredCountries, safeCurrentPage]);

  const handleRegionChange = (value: string) => {
    setRegion(value);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setQuery(value);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-3 md:grid-cols-[1fr_220px]">
        <input
          type="text"
          value={query}
          onChange={(event) => handleSearchChange(event.target.value)}
          placeholder="Search country name..."
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
        />
        <select
          value={region}
          onChange={(event) => handleRegionChange(event.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
        >
          <option value="All">All Regions</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      {filteredCountries.length === 0 ? (
        <EmptyState
          title="Negara Tidak Ditemukan"
          description="Coba ubah kata kunci pencarian atau pilih region lain untuk melihat hasil."
        />
      ) : (
        <>
          <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence>
              {paginatedCountries.map((country) => (
                <CountryCard key={country.cca3} country={country} />
              ))}
            </AnimatePresence>
          </motion.div>
          <Pagination
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
}
