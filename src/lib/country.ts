export type Country = "United States" | "United Kingdom" | "Germany";

/**
 * Maps a published country label ("In Germany", "United States Residents") to a
 * flag. Returns null for headings that are not about a donor country.
 */
export function countryForLabel(label: string): Country | null {
  const value = label.toLowerCase();
  if (value.includes("united states") || /\bu\.?s\.?a\.?\b/.test(value)) return "United States";
  if (value.includes("united kingdom") || /\bu\.?k\.?\b/.test(value)) return "United Kingdom";
  if (value.includes("germany")) return "Germany";
  return null;
}
