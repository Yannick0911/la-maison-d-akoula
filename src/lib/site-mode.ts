// Lu côté serveur uniquement. Tout ce qui n'est pas explicitement "production" est une démo.
export function isDemo(): boolean {
  return process.env.SITE_MODE !== "production";
}
