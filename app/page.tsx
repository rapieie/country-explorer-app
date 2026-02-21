import Link from "next/link";

export default function HomePage() {
  return (
    <section className="space-y-10">
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
        <div className="pointer-events-none absolute -top-20 -right-16 h-52 w-52 rounded-full bg-gradient-to-br from-cyan-200/60 to-blue-200/60 blur-2xl dark:from-cyan-400/20 dark:to-blue-400/20" />
        <p className="mb-3 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 dark:border dark:border-sky-400/30 dark:bg-sky-500/15 dark:text-sky-200">
          Country Explorer App
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 md:text-4xl">
          Jelajahi data negara dengan rendering modern di Next.js
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
          Proyek ini menggabungkan SSG, SSR, dan CSR untuk mendapatkan performa
          cepat, data fresh di halaman detail, serta pengalaman pencarian realtime.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/countries"
          className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
        >
          Explore Countries
        </Link>
        <Link
          href="/search"
          className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          Realtime Search
        </Link>
        <Link
          href="/favorites"
          className="rounded-xl border border-amber-300 bg-amber-50 px-5 py-3 text-sm font-semibold text-amber-700 transition hover:bg-amber-100 dark:border-amber-400/40 dark:bg-amber-400/15 dark:text-amber-200 dark:hover:bg-amber-400/25"
        >
          Favorites
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-600 dark:text-cyan-300">
            SSG
          </p>
          <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Countries list cepat dibuka
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Data daftar negara diprerender saat build untuk UX yang cepat.
          </p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-600 dark:text-sky-300">
            SSR
          </p>
          <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Detail negara selalu fresh
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Data detail dirender per request menggunakan cache no-store.
          </p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">
            CSR
          </p>
          <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Search interaktif realtime
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Debounce menjaga request tetap efisien saat user mengetik.
          </p>
        </article>
      </div>
    </section>
  );
}
