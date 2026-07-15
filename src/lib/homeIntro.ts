/**
 * In-memory intro flag — resets on full page reload (F5),
 * persists only across client-side remounts in the same SPA session.
 */
let homeIntroCompleted = false;

export function isHomeIntroCompleted(): boolean {
  return homeIntroCompleted;
}

export function markHomeIntroCompleted(): void {
  homeIntroCompleted = true;
}

export function resetHomeIntro(): void {
  homeIntroCompleted = false;
  try {
    sessionStorage.removeItem("propertizor-home-intro-done");
  } catch {
    // ignore
  }
}

export type HomeIntroPhase = "loading" | "flying" | "ready";

export function getInitialIntroPhase(): HomeIntroPhase {
  if (homeIntroCompleted) return "ready";
  return "loading";
}
