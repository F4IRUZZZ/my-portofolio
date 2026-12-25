"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Tema = "dark" | "light";

/** Toggle tema — pilihan disimpan di localStorage "theme" (PRD §10). */
export function ThemeToggle() {
  const [tema, setTema] = useState<Tema>("dark");
  const [siap, setSiap] = useState(false);

  useEffect(() => {
    const awal = document.documentElement.dataset.theme;
    if (awal === "light" || awal === "dark") setTema(awal);
    setSiap(true);
  }, []);

  function ganti() {
    const berikut: Tema = tema === "dark" ? "light" : "dark";
    setTema(berikut);
    document.documentElement.dataset.theme = berikut;
    try {
      localStorage.setItem("theme", berikut);
    } catch {
      // Penyimpanan tidak tersedia (mode privat) — tema tetap berubah di sesi ini.
    }
  }

  const terang = tema === "light";

  return (
    <button
      type="button"
      onClick={ganti}
      aria-pressed={terang}
      aria-label="Mode terang"
      title={terang ? "Ganti ke tema gelap" : "Ganti ke tema terang"}
      className="grid h-11 w-11 place-items-center rounded-full border border-line text-text transition-colors duration-[160ms] ease-out hover:border-signal hover:text-signal"
    >
      {siap ? (
        terang ? (
          <Moon size={18} aria-hidden="true" />
        ) : (
          <Sun size={18} aria-hidden="true" />
        )
      ) : (
        <span className="h-[18px] w-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
