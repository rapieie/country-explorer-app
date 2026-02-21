"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CountryCard from "@/components/CountryCard";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import SkeletonCard from "@/components/SkeletonCard";

type Country = {
  cca3: string;
  name: { common: string };
  flags: { png?: string; svg?: string; alt?: string };
  population: number;
  region: string;
};

const PAGE_SIZE = 12;

export default function SearchPage() {
  // CSR: useState + useEffect dipakai untuk search realtime di browser.
  // Dengan debounce 500ms, request API lebih hemat dan UX tetap responsif.
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");
  const [results, setResults] = useState<Country[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const keyword = query.trim();

    if (!keyword) {
      setResults([]);
      setErrorMsg("");
      setLoading(false);
      setCurrentPage(1);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      setErrorMsg("");

      try {
        const res = await fetch(
          `https://restcountries.com/v3.1/name/${encodeURIComponent(keyword)}?fields=cca3,name,flags,population,region`
        );

        if (!res.ok) {
          setResults([]);
          setErrorMsg("Tidak ada hasil.");
          return;
        }

        const data = (await res.json()) as Country[];
        setResults(data);
        setCurrentPage(1);

        if (data.length === 0) {
          setErrorMsg("Tidak ada hasil.");
        }
      } catch {
        setResults([]);
        setErrorMsg("Terjadi kesalahan saat mencari data.");
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const filteredResults = useMemo(
    () =>
      results.filter(
        (country) => region === "All" || country.region.toLowerCase() === region.toLowerCase()
      ),
    [region, results]
  );

  const totalPages = Math.max(1, Math.ceil(filteredResults.length / PAGE_SIZE));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedResults = useMemo(() => {
    const start = (safeCurrentPage - 1) * PAGE_SIZE;
    return filteredResults.slice(start, start + PAGE_SIZE);
  }, [filteredResults, safeCurrentPage]);

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
        Search Negara (CSR)
      </h1>

      <div className="grid gap-3 md:grid-cols-[1fr_220px]">
        <input
          type="text"
          placeholder="Ketik nama negara..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none ring-blue-500 transition focus:ring-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:ring-sky-500"
        />
        <select
          value={region}
          onChange={(event) => {
            setRegion(event.target.value);
            setCurrentPage(1);
          }}
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none ring-blue-500 transition focus:ring-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:ring-sky-500"
        >
          <option value="All">All Regions</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      {loading && query.trim() && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      )}

      {!loading && errorMsg && (
        <EmptyState
          title="Hasil Tidak Ditemukan"
          description={errorMsg}
        />
      )}

      {!loading && query.trim() && filteredResults.length > 0 && (
        <>
          <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence>
              {paginatedResults.map((country) => (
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

      {!loading && query.trim() && !errorMsg && filteredResults.length === 0 && (
        <EmptyState
          title="Region Tidak Cocok"
          description="Negara untuk kata kunci ini ada, tapi tidak masuk region yang sedang dipilih."
        />
      )}
    </section>
  );
}
