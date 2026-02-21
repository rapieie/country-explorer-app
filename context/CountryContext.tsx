"use client";

import {
  useCallback,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CountryItem = {
  cca3: string;
  name: { common: string };
  flags: { png?: string; svg?: string; alt?: string };
  population: number;
  region: string;
};

type CountryContextType = {
  countries: CountryItem[];
  loading: boolean;
  error: string;
  favorites: string[];
  favoriteCountries: CountryItem[];
  isFavorite: (cca3: string) => boolean;
  toggleFavorite: (cca3: string) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
};

const CountryContext = createContext<CountryContextType | undefined>(undefined);
const FAVORITES_KEY = "country-explorer-favorites";
const THEME_KEY = "country-explorer-theme";

export function CountryProvider({ children }: { children: ReactNode }) {
  const [countries, setCountries] = useState<CountryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    const savedFavorites = localStorage.getItem(FAVORITES_KEY);
    if (!savedFavorites) return [];
    try {
      const parsed = JSON.parse(savedFavorites) as string[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window === "undefined") return "light";
    const savedTheme = localStorage.getItem(THEME_KEY) as "light" | "dark" | null;
    const htmlHasDark = document.documentElement.classList.contains("dark");
    return savedTheme ?? (htmlHasDark ? "dark" : "light");
  });
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchCountries() {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=cca3,name,flags,population,region"
        );
        if (!res.ok) throw new Error("Gagal memuat jumlah negara");

        const data = (await res.json()) as CountryItem[];
        if (isMounted) {
          setCountries(
            data.sort((a, b) => a.name.common.localeCompare(b.name.common))
          );
        }
      } catch {
        if (isMounted) setError("Gagal memuat data negara");
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchCountries();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem(THEME_KEY, theme);
  }, [isReady, theme]);

  useEffect(() => {
    if (!isReady) return;
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites, isReady]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const isFavorite = useCallback(
    (cca3: string) => favorites.includes(cca3),
    [favorites]
  );

  const toggleFavorite = useCallback((cca3: string) => {
    setFavorites((prev) =>
      prev.includes(cca3) ? prev.filter((id) => id !== cca3) : [...prev, cca3]
    );
  }, []);

  const favoriteCountries = useMemo(
    () => countries.filter((country) => favorites.includes(country.cca3)),
    [countries, favorites]
  );

  const value = useMemo(
    () => ({
      countries,
      loading,
      error,
      favorites,
      favoriteCountries,
      isFavorite,
      toggleFavorite,
      theme,
      toggleTheme,
    }),
    [
      countries,
      error,
      favoriteCountries,
      favorites,
      isFavorite,
      loading,
      theme,
      toggleFavorite,
      toggleTheme,
    ]
  );

  return (
    <CountryContext.Provider value={value}>{children}</CountryContext.Provider>
  );
}

export function useCountryContext() {
  const ctx = useContext(CountryContext);
  if (!ctx) {
    throw new Error("useCountryContext harus digunakan di dalam CountryProvider");
  }
  return ctx;
}
