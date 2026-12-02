import localFont from "next/font/local";

// Self-hosted Latin subsets (see styles/fonts/OFL.txt), so pages make no
// requests to Google and the build needs no network.
//
// Until a web font arrives, text is set in a fallback sized to take up
// the same room, so nothing moves when the swap happens. next/font can
// generate that fallback, but only from local("Arial") or
// local("Times New Roman"). Chrome on Linux has neither and won't use
// Liberation Sans or Serif under those names, so the page fell back to
// an unsized system font there. The fallback faces are declared by hand
// in styles/globals.css instead, with the Liberation fonts named too.
export const fraunces = localFont({
  src: "../styles/fonts/fraunces-latin-opsz-wght.woff2",
  weight: "400 600",
  style: "normal",
  display: "swap",
  fallback: ["Fraunces Fallback", "Georgia", "serif"],
  adjustFontFallback: false,
});

export const raleway = localFont({
  src: "../styles/fonts/raleway-latin-wght.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  fallback: ["Raleway Fallback", "system-ui", "-apple-system", "sans-serif"],
  adjustFontFallback: false,
});
