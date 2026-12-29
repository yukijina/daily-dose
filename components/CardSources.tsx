/** The list of source links at the bottom of a card. */
export function CardSources({ sources }: { sources: { label: string; url: string }[] }) {
  return (
    <ul className="card-sources" aria-label="Sources">
      {sources.map(({ label, url }) => (
        <li key={url}>
          <a href={url} target="_blank" rel="noopener noreferrer">
            {label}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
