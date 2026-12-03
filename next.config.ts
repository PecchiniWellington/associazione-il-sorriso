import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sito interamente statico: `npm run build` produce la cartella `out/`,
  // pubblicabile su qualunque hosting (anche il vecchio hosting condiviso).
  output: "export",
  // Vuoto in locale e sul dominio vero; la build per GitHub Pages lo imposta
  // a `/associazione-il-sorriso` (vedi `.github/workflows/pages.yml`).
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  // `/chi-siamo/` -> `out/chi-siamo/index.html`: funziona su ogni server web
  // senza regole di riscrittura, e mantiene gli URL con la barra finale del
  // vecchio sito WordPress.
  trailingSlash: true,
  // L'ottimizzazione di next/image richiede un server: le immagini sono già
  // convertite in WebP da `npm run images`.
  images: { unoptimized: true },
  // Su GitHub Actions l'ID della build è il commit: rifare la build dello
  // stesso commit (il deploy notturno) dà file identici, e l'FTP carica solo
  // le pagine cambiate davvero. Le «d» diventano «x» perché Next evita gli ID
  // con «ad», che gli adblocker possono bloccare; negli hash la «x» non c'è,
  // quindi commit diversi restano ID diversi. In locale (`null`) resta casuale.
  generateBuildId: async () =>
    process.env.GITHUB_SHA?.replaceAll("d", "x") ?? null,
};

export default nextConfig;
