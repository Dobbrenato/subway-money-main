import { useEffect, useRef, useState } from "react";
import { ClonedOfferApp } from "./ClonedOfferApp";
import { Globe, Play, Gamepad2 } from "lucide-react";

declare global {
  interface Window {
    GAME_CONFIG?: Record<string, unknown>;
  }
}

type Lang = "en" | "pt-br";

const copy: Record<Lang, { title: string; tagline: string; play: string; chooseLang: string }> = {
  en: {
    title: "Metro Rush",
    tagline: "Dodge trains, collect coins, and outrun the guard.",
    play: "Play Now",
    chooseLang: "Language",
  },
  "pt-br": {
    title: "Metro Rush",
    tagline: "Desvie dos trens, colete moedas e fuja do guarda.",
    play: "Jogar Agora",
    chooseLang: "Idioma",
  },
};

export function GameLauncher() {
  const [lang, setLang] = useState<Lang>("en");
  const [started, setStarted] = useState(false);
  const configReady = useRef(false);

  useEffect(() => {
    if (configReady.current) return;
    configReady.current = true;
    window.GAME_CONFIG = { ...(window.GAME_CONFIG ?? {}), lang };
  }, [lang]);

  const handleStart = () => {
    window.GAME_CONFIG = { ...(window.GAME_CONFIG ?? {}), lang };
    setStarted(true);
  };

  if (started) {
    return <ClonedOfferApp />;
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#ffa4cd]">
      {/* Splash background with dark overlay so text pops. */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/assets/preload/splash_mip.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

      <main className="relative z-10 flex w-full max-w-md flex-col items-center px-6 text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 shadow-lg ring-1 ring-white/30 backdrop-blur-sm">
          <Gamepad2 className="h-9 w-9 text-white" aria-hidden="true" />
        </div>

        <h1 className="font-['Lilita_One'] text-6xl leading-none tracking-tight text-white drop-shadow-[0_4px_0_rgba(0,0,0,0.35)]">
          {copy[lang].title}
        </h1>
        <p className="mt-4 text-lg font-medium text-white/90 drop-shadow-md">
          {copy[lang].tagline}
        </p>

        <div className="mt-10 w-full rounded-2xl bg-white/15 p-4 shadow-xl ring-1 ring-white/25 backdrop-blur-md">
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-white/80">
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>{copy[lang].chooseLang}</span>
          </div>
          <div className="mt-3 flex justify-center gap-2">
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-full px-5 py-2 text-sm font-bold transition-all ${
                lang === "en"
                  ? "bg-white text-[#d63031] shadow-md"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang("pt-br")}
              aria-pressed={lang === "pt-br"}
              className={`rounded-full px-5 py-2 text-sm font-bold transition-all ${
                lang === "pt-br"
                  ? "bg-white text-[#d63031] shadow-md"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              Português
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleStart}
          className="mt-8 group flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-b from-[#ffd700] to-[#f39c12] px-8 py-4 text-2xl font-black uppercase tracking-wide text-white shadow-[0_6px_0_#a35b00,0_12px_24px_rgba(0,0,0,0.35)] transition-transform active:translate-y-1 active:shadow-[0_2px_0_#a35b00]"
          style={{ fontFamily: "'Lilita One', cursive" }}
        >
          <Play className="h-7 w-7 fill-white" aria-hidden="true" />
          {copy[lang].play}
        </button>
      </main>

      <footer className="absolute bottom-4 z-10 text-xs font-medium text-white/70">
        A remixed arcade experience.
      </footer>
    </div>
  );
}
