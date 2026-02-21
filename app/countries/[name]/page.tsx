import Image from "next/image";
import Link from "next/link";

type CountryDetail = {
  cca3: string;
  name: { common: string; official: string };
  flags: { png?: string; svg?: string; alt?: string };
  capital?: string[];
  population: number;
  region: string;
  subregion?: string;
  languages?: Record<string, string>;
  borders?: string[];
};

async function getCountryByName(name: string): Promise<CountryDetail | null> {
  // SSR: pakai no-store supaya detail selalu fresh per request.
  // Cocok untuk halaman detail yang akurasi datanya lebih penting daripada cache.
  const fields =
    "cca3,name,flags,capital,population,region,subregion,languages,borders";

  const strictUrl = `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fullText=true&fields=${fields}`;
  const strictRes = await fetch(strictUrl, { cache: "no-store" });

  if (strictRes.ok) {
    const strictData = (await strictRes.json()) as CountryDetail[];
    if (strictData[0]) return strictData[0];
  }

  // Fallback: beberapa nama umum negara tidak lolos fullText, jadi pakai pencarian longgar.
  const looseUrl = `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fields=${fields}`;
  const looseRes = await fetch(looseUrl, { cache: "no-store" });
  if (!looseRes.ok) return null;

  const looseData = (await looseRes.json()) as CountryDetail[];
  if (!looseData.length) return null;

  const normalized = name.toLowerCase();
  return (
    looseData.find(
      (country) =>
        country.name.common.toLowerCase() === normalized ||
        country.name.official.toLowerCase() === normalized
    ) ?? looseData[0]
  );
}

async function getBorderCountries(codes: string[]) {
  if (codes.length === 0) return [];

  const url = `https://restcountries.com/v3.1/alpha?codes=${codes.join(",")}&fields=cca3,name`;
  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) return [];

  const data = (await res.json()) as Array<{
    cca3: string;
    name: { common: string };
  }>;

  return data.sort((a, b) => a.name.common.localeCompare(b.name.common));
}

export default async function CountryDetailPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const decodedName = decodeURIComponent(name);
  const country = await getCountryByName(decodedName);

  if (!country) {
    return (
      <section className="space-y-4">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-200">
          <h2 className="font-semibold">Negara tidak ditemukan</h2>
          <p className="mt-1 text-sm">
            Data dengan nama {decodedName} tidak tersedia di API.
          </p>
        </div>
        <Link
          href="/countries"
          className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
        >
          Kembali ke daftar negara
        </Link>
      </section>
    );
  }

  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "Tidak tersedia";
  const borderCountries = await getBorderCountries(country.borders ?? []);
  const flagUrl = country.flags.svg || country.flags.png;

  return (
    <section className="space-y-6">
      <Link
        href="/countries"
        className="inline-block rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-800 transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
      >
        Kembali
      </Link>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative min-h-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-600 dark:bg-slate-900">
          {flagUrl ? (
            <Image
              src={flagUrl}
              alt={country.flags.alt || country.name.common}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-slate-500 dark:text-slate-300">
              Bendera tidak tersedia
            </div>
          )}
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-600 dark:bg-slate-900">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            {country.name.official}
          </h1>
          <p>
            <span className="font-semibold">Nama Umum:</span> {country.name.common}
          </p>
          <p>
            <span className="font-semibold">Ibu Kota:</span>{" "}
            {country.capital?.join(", ") || "Tidak tersedia"}
          </p>
          <p>
            <span className="font-semibold">Populasi:</span>{" "}
            {country.population.toLocaleString("id-ID")}
          </p>
          <p>
            <span className="font-semibold">Region:</span> {country.region}
          </p>
          <p>
            <span className="font-semibold">Subregion:</span>{" "}
            {country.subregion || "Tidak tersedia"}
          </p>
          <p>
            <span className="font-semibold">Bahasa:</span> {languages}
          </p>

          <div className="pt-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Border Countries
            </h2>
            {borderCountries.length === 0 ? (
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Negara ini tidak memiliki perbatasan darat.
              </p>
            ) : (
              <div className="mt-2 flex flex-wrap gap-2">
                {borderCountries.map((border) => (
                  <Link
                    key={border.cca3}
                    href={`/countries/${encodeURIComponent(border.name.common)}`}
                    className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-sm text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  >
                    {border.name.common}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
