import type { SortMode } from "../types";
import "./FeedToolbar.css";

interface FeedToolbarProps {
  query: string;
  onQueryChange: (query: string) => void;
  sortMode: SortMode;
  onSortChange: (mode: SortMode) => void;
}

const SORT_OPTIONS: { mode: SortMode; label: string }[] = [
  { mode: "recent", label: "Récents" },
  { mode: "popular", label: "Populaires" },
  { mode: "favorites", label: "Favoris" },
];

export function FeedToolbar({ query, onQueryChange, sortMode, onSortChange }: FeedToolbarProps) {
  return (
    <div className="feed-toolbar">
      <label htmlFor="feed-search" className="sr-only">Rechercher dans le fil</label>
      <input
        id="feed-search"
        type="search"
        className="feed-toolbar__search"
        placeholder="Rechercher dans le fil"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
      <div className="segmented" role="group" aria-label="Trier et filtrer le fil">
        {SORT_OPTIONS.map(({ mode, label }) => (
          <button
            key={mode}
            type="button"
            className="segmented__btn"
            aria-pressed={sortMode === mode}
            onClick={() => onSortChange(mode)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
