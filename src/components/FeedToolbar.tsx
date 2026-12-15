import "./FeedToolbar.css";

interface FeedToolbarProps {
  query: string;
  onQueryChange: (query: string) => void;
}

export function FeedToolbar({ query, onQueryChange }: FeedToolbarProps) {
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
    </div>
  );
}
