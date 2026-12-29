import Link from "next/link";

const information = {
  help: {
    title: "Help & support",
    intro: "A little guidance for your next learning step.",
    sections: [
      [
        "Start learning",
        "Choose Learn, select a subject, then open a topic. Each topic includes an explanation, games, optional notes, practice, assignments and a summary.",
      ],
      [
        "Keep your work",
        "Guest Mode needs no account. Signed-in work is saved privately to your Firebase account once account services are configured. Keep the page open until the saving indicator confirms your changes. Design-preview routes keep separate browser-only data. Avoid credentials or sensitive information in notes.",
      ],
      [
        "Reminders",
        "Calendar reminders need your permission and the app to remain open. They are not email reminders or guaranteed background notifications.",
      ],
      [
        "Report a problem",
        "Email the support address below with the page you visited, what you expected and what happened. Never include passwords, login codes, tokens or private notes.",
      ],
    ],
  },
  privacy: {
    title: "Privacy at LUMO",
    intro: "Know where your information goes before you use LUMO.",
    sections: [
      [
        "On this device",
        "Guest and design-preview records stay in this browser. Real-account notes, coding drafts, progress, display name, learning preferences and study plans are saved in Firestore under your Firebase user ID. Private account records are held in memory while the page is open, without an offline browser database. Theme preferences remain on the device.",
      ],
      [
        "Account controls",
        "Google and password-free email sign-in use Firebase Authentication. Firebase processes your account email and authentication information. LUMO does not maintain a password database or duplicate your email in learning records. Sign-in uses browser-session persistence. Sign out when using a shared device.",
      ],
      [
        "Connections",
        "The app loads from its hosting server, which receives ordinary web requests. External resource links take you to other providers and their policies. No analytics integration is included in the current app.",
      ],
      [
        "Your choices",
        "Contact lumosupport01@gmail.com from your account email to request access, correction or deletion. We verify requests before acting. Clearing browser storage does not delete cloud records. LUMO currently has no automated expiry of learning records; retention and backup arrangements must be approved before public launch.",
      ],
    ],
  },
  terms: {
    title: "Using LUMO",
    intro: "A simple explanation of what this version offers.",
    sections: [
      [
        "Learning feedback",
        "Lessons and games help you practise. Badges and scores are learning feedback, not accredited certificates, verified grades or guarantees of employment.",
      ],
      [
        "Assignments",
        "Coding assignments currently use written answers and self-review. LUMO does not run your submitted code. Test examples in an appropriate local environment before relying on them.",
      ],
      [
        "Responsible use",
        "Do not enter credentials, confidential information or other people's personal data. External resources belong to their respective providers.",
      ],
      [
        "Before public registration",
        "The first real-account pilot is for adults aged 18 or over. Guest Mode is available without an account. The service operates under the name LUMO, with support at lumosupport01@gmail.com. Final operator identification, retention, complaints handling and launch terms still require owner approval before public registration opens.",
      ],
    ],
  },
  security: {
    title: "Security & account status",
    intro:
      "Clear information about what is protected and what is still being built.",
    sections: [
      [
        "Current status",
        "The application integrates Firebase Authentication and account-owned Firestore records. Cloud provider configuration and a live sign-in/save test are release requirements. Database rules enforce ownership independently of the page navigation. The account workspace has no administrator privileges. Design-preview administration is disabled in production.",
      ],
      [
        "Implemented safeguards",
        "The app validates its environment configuration, bounds local learning records and avoids executing submitted code. Response headers restrict framing, browser permissions and content sniffing. These measures do not replace account security or database access rules.",
      ],
      [
        "Before launch",
        "Real accounts require verified authentication, tested per-user data access, protected administration, account deletion, abuse controls, backups and recovery testing. A successful local test is not an independent production security assessment.",
      ],
      [
        "Report safely",
        "Email the support address below with the affected page and a short description. Do not publish learner information or secrets. Do not include passwords, login codes or tokens.",
      ],
    ],
  },
} as const;

export function InformationPage({ kind }: { kind: keyof typeof information }) {
  const content = information[kind];
  return (
    <main id="main-content" className="information-page">
      <Link href="/app/dashboard" className="back-link">
        ← Back to my workspace
      </Link>
      <h1>{content.title}</h1>
      <p className="information-intro">{content.intro}</p>
      <div className="information-sections">
        {content.sections.map(([title, text]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
      </div>
      <p className="information-date">
        Pilot information · Updated 11 October 2026
      </p>
      {(kind === "help" || kind === "security") && (
        <p>
          <a className="text-link" href="mailto:lumosupport01@gmail.com">
            lumosupport01@gmail.com
          </a>{" "}
          · Response times are not guaranteed.
        </p>
      )}
    </main>
  );
}
