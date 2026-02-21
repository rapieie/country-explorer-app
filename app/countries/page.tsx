import CountriesGridClient from "@/components/CountriesGridClient";

type Country = {
  cca3: string;
  name: { common: string };
  flags: { png?: string; svg?: string; alt?: string };
  population: number;
  region: string;
};

async function getCountries(): Promise<Country[] | null> {
  // SSG: tanpa "no-store", data dirender saat build agar initial load cepat.
  // Strategi ini cocok untuk data daftar yang jarang butuh realtime update.
  try {
    const res = await fetch(
      "https://restcountries.com/v3.1/all?fields=cca3,name,flags,population,region"
    );

    if (!res.ok) {
      return null;
    }

    const data = (await res.json()) as Country[];
    return data.sort((a, b) => a.name.common.localeCompare(b.name.common));
  } catch {
    return null;
  }
}

export default async function CountriesPage() {
  const countries = await getCountries();

  if (!countries) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-200">
        <h2 className="font-semibold">Gagal memuat data negara</h2>
        <p className="mt-1 text-sm">
          Coba refresh halaman atau cek koneksi internet kamu.
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
        Countries (SSG)
      </h1>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        Halaman ini digenerate secara statis untuk performa lebih cepat, lalu
        pencarian, filter region, dan pagination diproses di client untuk UX
        interaktif.
      </p>

      <CountriesGridClient countries={countries} />
    </section>
  );
}
