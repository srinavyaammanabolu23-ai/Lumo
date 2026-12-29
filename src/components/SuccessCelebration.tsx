import type { CSSProperties } from "react";
export function SelectionMark() {
  return (
    <span className="selection-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="m5 12 4 4L19 6" />
      </svg>
    </span>
  );
}
export function SuccessCelebration({
  title = "Correct!",
  message = "Nice work — you connected the idea.",
  heading = "h3",
  announce = true,
}: {
  title?: string;
  message?: string;
  heading?: "h1" | "h2" | "h3" | "h4";
  announce?: boolean;
}) {
  const Heading = heading;
  return (
    <div className="success-celebration" role={announce ? "status" : undefined}>
      <div className="success-art" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <span
            className={`success-spark spark-${i % 4}`}
            key={i}
            style={
              {
                "--angle": `${i * 22.5}deg`,
                "--radius": `${55 + (i % 3) * 7}px`,
                "--delay": `${(i % 4) * 45}ms`,
              } as CSSProperties
            }
          />
        ))}
        <span className="success-check">
          <svg viewBox="0 0 64 64">
            <path d="m17 32 10 10 21-23" />
          </svg>
        </span>
      </div>
      <Heading>{title}</Heading>
      <p>{message}</p>
    </div>
  );
}
