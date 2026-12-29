import Link from "next/link";
import { Icon } from "./Icons";
import { ConceptExample } from "@/components/ConceptExample";
import { conceptExamples } from "@/modules/curriculum/concept-examples";
const variableExample = conceptExamples.variables!;
export function GuestDemo() {
  return (
    <main id="main-content" className="page-width ref-guest-intro">
      <div className="ref-heading-line">
        <Link className="back-link" href="/">
          ← Home
        </Link>
        <span className="ref-badge">Guest Mode</span>
      </div>
      <p className="eyebrow">ONE CONCEPT · A SIMPLE FIRST LOOK</p>
      <h1>Discover Variables in Python</h1>
      <p>
        Read a small concept guide and see how a full LUMO topic is organized.
        No programming experience needed.
      </p>
      <nav className="ref-tabs" aria-label="Guest guide sections">
        <a href="#overview">Overview</a>
        <a href="#notes">Notes</a>
        <a href="#summary">Summary</a>
      </nav>
      <div className="ref-guest-columns">
        <div>
          <section id="overview" className="ref-card">
            <Icon kind="book" tone="violet" />
            <h2>What is a variable?</h2>
            <p>
              A game needs to keep track of a player’s score. Follow this one
              situation to see what a variable’s name and value mean.
            </p>
            <ConceptExample example={variableExample} showReflection={false} />
          </section>
          <section id="notes" className="ref-card">
            <Icon kind="notes" tone="pink" />
            <h2>Your first learning notes</h2>
            <ul className="ref-check-list">
              <li>
                The score label represents the name; 10 is its starting value.
              </li>
              <li>A value might be a number, text or a true/false answer.</li>
              <li>After earning 5 points, the same name refers to 15.</li>
              <li>Clear names make a program easier to understand.</li>
            </ul>
            <h3>What you will learn in the full topic</h3>
            <p>
              Choosing names, assigning and updating values, recognizing common
              value types, and using variables in everyday problems such as
              tracking the player’s score.
            </p>
          </section>
          <section id="summary" className="ref-card ref-soft-note">
            <h2>Explain a variable in your own words</h2>
            <p>
              <strong>Score label → 10 points → updated to 15 points.</strong>
            </p>
            <p>{variableExample.ownWords}</p>
            <details>
              <summary>See one possible explanation</summary>
              <p>{variableExample.takeaway}</p>
            </details>
          </section>
        </div>
        <aside
          className="ref-card ref-topic-roadmap"
          aria-label="Full topic features"
        >
          <p className="eyebrow">THE FULL LEARNING EXPERIENCE</p>
          <h2>Inside every topic</h2>
          <p>
            This guest guide includes the overview, notes and summary. The full
            topic adds practice and application in this order.
          </p>
          <ol>
            {[
              [
                "book",
                "Overview & learning notes",
                "Understand the idea and what you will learn.",
                "Included in this guide",
              ],
              [
                "play",
                "Three concept games",
                "Play small games that use the ideas you just learned.",
                "Full topic",
              ],
              [
                "notes",
                "MCQ practice",
                "Check your understanding and read the explanation for each answer.",
                "Full topic",
              ],
              [
                "file",
                "Coding assignments",
                "Apply the topic in two or three small coding problems after practice.",
                "Full topic",
              ],
              [
                "check",
                "Summary & personal notes",
                "Review the key points and keep your own notes.",
                "Summary included · editor in full topic",
              ],
            ].map(([kind, title, description, availability], i) => (
              <li key={title}>
                <span className="ref-topic-number">{i + 1}</span>
                <div>
                  <Icon kind={kind!} small />
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="ref-caption">{availability}</span>
                </div>
              </li>
            ))}
          </ol>
          <div className="ref-soft-note">
            <h3>A little time to recall</h3>
            <p>
              The full platform also has a 5–10 minute Quick Test Board and
              short, swipeable revision notes for a refresher before an
              interview.
            </p>
          </div>
          <Link className="button ref-full-button" href="/register">
            Explore the Create Account preview →
          </Link>
          <p className="ref-caption">
            Full-topic access is intended for registered learners. Account
            creation is currently a labelled preview.
          </p>
          <Link className="text-link" href="/login">
            Already have an account? Log in →
          </Link>
        </aside>
      </div>
      <Link className="text-link" href="/explore/programming-languages/python">
        See the Python topic roadmap →
      </Link>
    </main>
  );
}
