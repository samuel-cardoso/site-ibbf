import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pt", "en"],
  defaultLocale: "pt",
  localePrefix: "never",
  // O seletor de idioma está oculto: o site abre sempre em português, sem
  // considerar o idioma do navegador nem o cookie NEXT_LOCALE. Para reativar o
  // inglês, remova esta linha.
  localeDetection: false,
});
