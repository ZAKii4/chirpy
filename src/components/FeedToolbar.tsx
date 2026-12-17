import type { ReactNode } from "react";
import type { SortMode } from "../types";
import { BookmarkIcon, FlameIcon, SearchIcon, SparklesIcon } from "./icons";
import "./FeedToolbar.css";

interface FeedToolbarProps {
  query: string;
  onQueryChange: (query: string) => void;
  sortMode: SortMode;
  onSortChange: (mode: SortMode) => void;
}

const SORT_OPTIONS: { mode: SortMode; label: string; icon: ReactNode }[] = [
  { mode: "recent", label: "Récents", icon: <SparklesIcon size={15} /> },
  { mode: "popular", label: "Populaires", icon: <FlameIcon size={15} /> },
  { mode: "favorites", label: "Favoris", icon: <BookmarkIcon size={15} /> },
];

export function FeedToolbar({ query, onQueryChange, sortMode, onSortChange }: FeedToolbarProps) {
  return (
    <div className="feed-toolbar">
      <div className="feed-toolbar__search-wrap">
        <span className="feed-toolbar__search-icon">
          <SearchIcon size={16} />
        </span>
        <label htmlFor="feed-search" className="sr-only">Rechercher dans le fil</label>
        <input
          id="feed-search"
          type="search"
          className="feed-toolbar__search"
          placeholder="Rechercher un mot-clé…"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
        {query !== "" && (
          <button
            type="button"
            className="feed-toolbar__clear"
            aria-label="Effacer la recherche"
            onClick={() => onQueryChange("")}
          >
            ×
          </button>
        )}
      </div>

      <div className="segmented" role="group" aria-label="Trier et filtrer le fil">
        {SORT_OPTIONS.map(({ mode, label, icon }) => (
          <button
            key={mode}
            type="button"
            className="segmented__btn"
            aria-pressed={sortMode === mode}
            onClick={() => onSortChange(mode)}
          >
            {icon}
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
