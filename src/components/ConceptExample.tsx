import type { ConceptExampleContent } from "@/modules/curriculum/concept-examples";
export function ConceptExample({
  example,
  showReflection = true,
}: {
  example: ConceptExampleContent;
  showReflection?: boolean;
}) {
  return (
    <section
      className="concept-story"
      aria-label="Step-by-step everyday example"
    >
      <p className="eyebrow">UNDERSTAND IT THROUGH AN EXAMPLE</p>
      <h3>{example.title}</h3>
      <p>{example.situation}</p>
      <ol>
        {example.steps.map(({ action, meaning }, i) => (
          <li key={action}>
            <span className="ref-topic-number" aria-hidden="true">
              {i + 1}
            </span>
            <div>
              <h4>{action}</h4>
              <p>
                <strong>Connection to the concept:</strong> {meaning}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <div className="ref-soft-note">
        <strong>What the example shows</strong>
        <p>{example.takeaway}</p>
      </div>
      {showReflection && (
        <div className="concept-story-reflection">
          <h4>Explain it in your own words</h4>
          <p>{example.ownWords}</p>
          <details>
            <summary>See one possible explanation</summary>
            <p>{example.takeaway}</p>
          </details>
        </div>
      )}
    </section>
  );
}
