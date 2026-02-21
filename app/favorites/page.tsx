"use client";

import CountryCard from "@/components/CountryCard";
import EmptyState from "@/components/EmptyState";
import SkeletonCard from "@/components/SkeletonCard";
import { useCountryContext } from "@/context/CountryContext";
import Link from "next/link";

export default function FavoritesPage() {
  const { favoriteCountries, loading, error } = useCountryContext();

  if (loading) {
    return (
      <section className="space-y-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
          Favorite Countries
        </h1>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="space-y-4">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
          Favorite Countries
        </h1>
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-200">
          <h2 className="font-semibold">Data favorites tidak bisa dimuat</h2>
          <p className="mt-1 text-sm">Silakan refresh halaman dan coba lagi.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
        Favorite Countries
      </h1>
      {favoriteCountries.length === 0 ? (
        <EmptyState
          title="Belum Ada Favorites"
          description="Klik ikon bintang pada card negara untuk menyimpan daftar favoritmu."
          action={
            <Link
              href="/countries"
              className="inline-block rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              Jelajahi Countries
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favoriteCountries.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      )}
    </section>
  );
}
