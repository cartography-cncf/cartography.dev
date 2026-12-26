/** Shown when the GitHub API is unreachable or rate limits the build. */
const FALLBACK_STARS = 4200;

export async function getStars(): Promise<number> {
  try {
    const response = await fetch("https://api.github.com/repos/cartography-cncf/cartography", {
      next: { revalidate: 3600 },
    });
    if (!response.ok) return FALLBACK_STARS;
    const { stargazers_count: stars } = await response.json();
    return typeof stars === "number" ? stars : FALLBACK_STARS;
  } catch {
    return FALLBACK_STARS;
  }
}

export function formatStars(stars: number): string {
  return `${(stars / 1000).toFixed(1)}k`;
}
