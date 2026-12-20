export interface ImageSet { medium?: string | null; original?: string | null; }
export interface Rating { average?: number | null; }
export interface Show {
  id: number; name: string; language?: string | null; genres?: string[] | null;
  status?: string | null; runtime?: number | null; averageRuntime?: number | null;
  premiered?: string | null; ended?: string | null; officialSite?: string | null;
  summary?: string | null; image?: ImageSet | null; rating?: Rating | null;
  type?: string | null; network?: { name?: string } | null;
  webChannel?: { name?: string } | null;
}
export interface SearchResult { score: number; show: Show; }
export interface Episode {
  id: number; name: string; season: number; number: number | null;
  runtime?: number | null; airdate?: string | null; summary?: string | null;
  image?: ImageSet | null;
}