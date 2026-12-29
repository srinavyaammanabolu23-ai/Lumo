export function Icon({
  kind = "book",
  tone = "violet",
  small = false,
}: {
  kind?: string;
  tone?: string;
  small?: boolean;
}) {
  const paths: Record<string, string> = {
    book: "M12 5v15M12 5C9 3 5 3 2 5v14c3-2 7-2 10 1 3-3 7-3 10-1V5c-3-2-7-2-10 0Z",
    play: "M7 7h10c3 0 5 11 3 12-2 1-4-4-5-4H9c-1 0-3 5-5 4-2-1 0-12 3-12Zm1 3v5m-2-2h4m6-1h.1m2 2h.1",
    notes: "M14 4H4v17h16V10M10 14l1-4 8-8 3 3-8 8-4 1Z",
    chart: "M4 20v-7m5 7V9m5 11V6m5 14V3M3 7l6-3 5 1 6-4",
    home: "m2 11 10-9 10 9M5 9v12h5v-7h4v7h5V9",
    calendar: "M4 5h16v16H4V5Zm3-3v6m10-6v6M4 10h16m-12 4h2m4 0h2m-8 4h2m4 0h2",
    calculator: "M5 2h14v20H5V2Zm3 3h8v4H8V5Zm0 8h1m5 0h1m-7 4h1m5 0h1",
    person: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-3c0-7 16-7 16 0v3H4Z",
    globe:
      "M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0ZM2 12h20M12 2c-5 5-5 15 0 20 5-5 5-15 0-20Z",
    chip: "M6 6h12v12H6V6Zm3 3h6v6H9V9ZM9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4",
    file: "M4 2h10l6 6v14H4V2Zm10 0v6h6M8 12h8m-8 4h8",
    check: "m5 12 4 4L19 6",
    bolt: "m13 2-8 12h7l-1 8 8-12h-7l1-8Z",
    lock: "M6 10h12v11H6V10Zm3 0V6a3 3 0 0 1 6 0v4",
    trophy:
      "M7 2h10v7c0 7-10 7-10 0V2Zm0 2H2v3c0 4 5 4 5 4m10-7h5v3c0 4-5 4-5 4M12 14v6m-5 2h10",
  };
  return (
    <span
      className={`ref-icon tone-${tone} ${small ? "ref-icon-small" : ""}`}
      aria-hidden="true"
    >
      {kind === "python" ? (
        <span className="python-mark">
          <b>Py</b>
        </span>
      ) : (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={paths[kind] ?? paths.book} />
        </svg>
      )}
    </span>
  );
}
export function HeroArtwork() {
  return (
    <svg
      className="ref-hero-art"
      viewBox="0 0 520 380"
      role="img"
      aria-label="A laptop surrounded by soft lavender, blush and sky-blue waves"
    >
      <defs>
        <linearGradient id="hero-wave" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#8a8bff" />
          <stop offset=".42" stopColor="#ded0ff" />
          <stop offset=".7" stopColor="#ffbed9" />
          <stop offset="1" stopColor="#88c9ff" />
        </linearGradient>
        <linearGradient id="hero-screen" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#14245a" />
          <stop offset="1" stopColor="#2c3478" />
        </linearGradient>
      </defs>
      <path
        d="M30 275C95 218 61 64 151 45s85 141 177 97 154-7 155 66-112 134-180 109-107 83-189 17S-16 315 30 275Z"
        fill="url(#hero-wave)"
        opacity=".7"
      />
      <path
        d="M12 305c84-84 148-73 214-41s125 39 263-71c-5 87-98 154-182 149S183 351 99 341 18 330 12 305Z"
        fill="url(#hero-wave)"
        opacity=".8"
      />
      <rect
        x="162"
        y="116"
        width="282"
        height="183"
        rx="12"
        fill="#151c44"
        transform="rotate(-3 303 208)"
      />
      <rect
        x="171"
        y="125"
        width="264"
        height="166"
        rx="6"
        fill="url(#hero-screen)"
        transform="rotate(-3 303 208)"
      />
      <path d="M145 299h313l-20 18H163Z" fill="#7476af" />
      <path d="M254 300h80l-8 7h-66Z" fill="#c2c3e6" />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i}>
          <rect
            x="184"
            y={145 + i * 14}
            width="5"
            height="3"
            rx="1"
            fill="#8995d3"
          />
          <rect
            x={199 + (i % 3) * 13}
            y={145 + i * 14}
            width={45 + (i % 4) * 18}
            height="3"
            rx="1"
            fill={i % 2 ? "#73a7ec" : "#b99aff"}
          />
          <rect
            x={270 + (i % 3) * 14}
            y={145 + i * 14}
            width={30 + (i % 4) * 12}
            height="3"
            rx="1"
            fill="#577fbe"
          />
        </g>
      ))}
      <circle cx="70" cy="105" r="3" fill="#b4a9ff" />
      <circle cx="474" cy="303" r="3" fill="#f5abd3" />
      <path
        d="M107 78v9m-4-4h8M459 89v10m-5-5h10"
        stroke="#baa9ed"
        strokeWidth="2"
      />
    </svg>
  );
}
