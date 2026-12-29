export type SubjectRoadmap = {
  slug: string;
  title: string;
  category: "Programming Languages" | "DevOps & Deployment";
  kind: string;
  tone: string;
  description: string;
  useCase: string;
  recommendedBefore: string;
  example: { situation: string; steps: [string, string][]; takeaway: string };
  topics: [string, string][];
  sources: { title: string; href: string }[];
};
export const subjectRoadmaps: SubjectRoadmap[] = [
  {
    slug: "rust",
    title: "Rust",
    category: "Programming Languages",
    kind: "Programming language",
    tone: "orange",
    description:
      "Build efficient programs while learning ownership and borrowing.",
    useCase:
      "Systems software, command-line tools and performance-sensitive services.",
    recommendedBefore:
      "Start with variables, conditions and functions; previous programming experience helps.",
    example: {
      situation:
        "A library lets readers consult a reference book but reserves exclusive access for an editor.",
      steps: [
        [
          "The library keeps responsibility for the book.",
          "Ownership describes which part of a Rust program is responsible for a value.",
        ],
        [
          "A reader consults the book without taking ownership.",
          "Borrowing lets code use a reference to a value without becoming its owner.",
        ],
        [
          "An editor needs exclusive access to change it.",
          "Rust restricts conflicting mutable and shared borrows; the compiler checks these rules.",
        ],
      ],
      takeaway:
        "The analogy introduces ownership and borrowing. Rust applies precise rules to values and references, rather than a physical borrowing queue.",
    },
    topics: [
      [
        "Getting started & Cargo",
        "Create a project and understand the build workflow.",
      ],
      [
        "Variables & data types",
        "Bindings, mutability, numbers, strings and tuples.",
      ],
      ["Conditions & loops", "Choose branches and repeat instructions."],
      ["Functions", "Parameters, expressions and return values."],
      ["Ownership & borrowing", "Moves, references and borrowing rules."],
      [
        "Structs, enums & pattern matching",
        "Model related data and handle alternatives.",
      ],
      ["Collections & error handling", "Vectors, maps, Option and Result."],
      [
        "Traits, tests & a small project",
        "Share behavior, verify it and apply the foundations.",
      ],
    ],
    sources: [
      {
        title: "The Rust Programming Language",
        href: "https://doc.rust-lang.org/book/",
      },
    ],
  },
  {
    slug: "kotlin",
    title: "Kotlin",
    category: "Programming Languages",
    kind: "Programming language",
    tone: "violet",
    description:
      "Learn a language used for Android, server and multiplatform applications.",
    useCase:
      "Android apps, JVM backend services and shared multiplatform application logic.",
    recommendedBefore:
      "Begin with language fundamentals. Android UI development is a later specialization.",
    example: {
      situation:
        "A delivery form has a required address and an optional apartment number.",
      steps: [
        [
          "Require an address before delivery.",
          "A non-null Kotlin type describes a value that cannot normally be null.",
        ],
        [
          "Allow the apartment number to be absent.",
          "A nullable type explicitly allows a missing value.",
        ],
        [
          "Check the optional field before using it.",
          "Safe calls and fallback values help code handle null explicitly.",
        ],
      ],
      takeaway:
        "Null means no value is present. Kotlin distinguishes nullable and non-null types so absence can be handled deliberately.",
    },
    topics: [
      ["Getting started", "A first Kotlin program and the JVM environment."],
      ["Variables & types", "val, var, inference and basic values."],
      ["Conditions & loops", "if expressions, when and iteration."],
      ["Functions & lambdas", "Parameters, returns and reusable behavior."],
      ["Null safety", "Nullable types, safe calls and fallback values."],
      ["Classes & data classes", "Model objects and structured values."],
      ["Collections & transformations", "Lists, maps, filtering and mapping."],
      [
        "Coroutines & application directions",
        "Introduce asynchronous work, then explore Android, server or multiplatform development.",
      ],
    ],
    sources: [
      {
        title: "Kotlin: get started",
        href: "https://kotlinlang.org/docs/getting-started.html",
      },
    ],
  },
  {
    slug: "swift",
    title: "Swift",
    category: "Programming Languages",
    kind: "Programming language",
    tone: "pink",
    description:
      "Learn Swift fundamentals before building Apple-platform applications.",
    useCase:
      "iOS and macOS apps, plus other supported application and server environments.",
    recommendedBefore:
      "Start with Swift language basics. SwiftUI and Apple app projects follow later.",
    example: {
      situation:
        "A contact card may include a phone number, or that field may be empty.",
      steps: [
        [
          "Treat the number as a field that may be absent.",
          "A Swift optional can contain a value or nil.",
        ],
        [
          "Check whether the field contains a number.",
          "Optional binding safely obtains the value when it exists.",
        ],
        [
          "Offer another contact method when it is empty.",
          "A fallback branch handles absence without force-unwrapping the optional.",
        ],
      ],
      takeaway:
        "An optional makes a possibly missing value explicit. Code handles both the present and absent cases.",
    },
    topics: [
      [
        "Getting started",
        "Run a first Swift program and understand its tools.",
      ],
      [
        "Constants, variables & types",
        "let, var, strings, numbers and inference.",
      ],
      ["Conditions & loops", "if, switch, ranges and iteration."],
      [
        "Functions & closures",
        "Parameters, return values and reusable actions.",
      ],
      ["Optionals", "nil, optional binding and safe fallback behavior."],
      ["Collections", "Arrays, dictionaries and sets."],
      ["Structs, classes & protocols", "Model data and shared behavior."],
      [
        "Error handling & app direction",
        "Handle failures before moving into SwiftUI and app projects.",
      ],
    ],
    sources: [
      {
        title: "A Swift Tour",
        href: "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/guidedtour/",
      },
    ],
  },
  {
    slug: "docker",
    title: "Docker",
    category: "DevOps & Deployment",
    kind: "Container platform",
    tone: "blue",
    description: "Package an application and its dependencies into containers.",
    useCase:
      "Consistent development and test environments, packaging services and preparing deployments.",
    recommendedBefore:
      "Understand a simple application, command-line basics and files before container workflows.",
    example: {
      situation:
        "A café shares a standard recipe and ingredient kit with several kitchens.",
      steps: [
        [
          "Prepare a reusable kit.",
          "An image is a template containing application files and dependencies.",
        ],
        [
          "Use the kit to serve an order.",
          "A container is an instance created from an image; it can be started and stopped.",
        ],
        [
          "Make another order from the same kit.",
          "Multiple containers can use the same image while keeping separate running state.",
        ],
      ],
      takeaway:
        "An image is the reusable template; a container is an instance of it. Compatible host platforms, configuration and external services still matter.",
    },
    topics: [
      [
        "Containers & images",
        "Distinguish a reusable image from a running container.",
      ],
      [
        "Container lifecycle",
        "Create, start, inspect, stop and remove containers.",
      ],
      ["Dockerfiles & builds", "Describe the steps that produce an image."],
      [
        "Ports & networking",
        "Connect applications and publish a container port.",
      ],
      [
        "Volumes & persistent data",
        "Keep needed data beyond a container's lifecycle.",
      ],
      [
        "Configuration & secrets",
        "Understand environment configuration and avoid embedding secrets in images.",
      ],
      ["Docker Compose", "Describe several related services together."],
      [
        "Registries & delivery",
        "Version images and understand a basic delivery workflow.",
      ],
    ],
    sources: [
      {
        title: "Docker overview",
        href: "https://docs.docker.com/get-started/docker-overview/",
      },
    ],
  },
  {
    slug: "jenkins",
    title: "Jenkins",
    category: "DevOps & Deployment",
    kind: "CI/CD automation server",
    tone: "teal",
    description: "Automate repeatable build, test and software-delivery steps.",
    useCase:
      "Continuous integration and delivery pipelines that check changes and prepare releases.",
    recommendedBefore:
      "Learn Git, command-line basics and how an application is built and tested; Docker knowledge helps with container pipelines.",
    example: {
      situation:
        "A workshop follows the same inspection checklist for each new batch.",
      steps: [
        [
          "Start the checklist when a new batch arrives.",
          "A configured trigger can start a Jenkins pipeline when source changes.",
        ],
        [
          "Build the product and inspect it.",
          "Pipeline stages run configured build and test commands on an agent.",
        ],
        [
          "Release only when the checks permit it.",
          "A configured delivery stage follows successful checks; failed stages can prevent later release steps.",
        ],
      ],
      takeaway:
        "Jenkins coordinates the workflow. It relies on configured commands, tools, agents and release policies; installing it does not automatically deploy an app.",
    },
    topics: [
      [
        "CI & CD fundamentals",
        "Explain continuous integration, delivery and deployment.",
      ],
      [
        "Jobs, triggers & source control",
        "Connect a repository and choose when checks run.",
      ],
      [
        "Jenkinsfile & pipelines",
        "Store the workflow definition with the source.",
      ],
      ["Stages, steps & agents", "Organize work and choose where it executes."],
      [
        "Builds, tests & failure feedback",
        "Read results and understand failed checks.",
      ],
      [
        "Artifacts & credentials",
        "Retain build outputs and handle protected credentials.",
      ],
      [
        "Docker in a pipeline",
        "Use container-based build environments where configured.",
      ],
      [
        "Release gates & delivery",
        "Introduce approvals, release controls and rollback planning.",
      ],
    ],
    sources: [
      { title: "Jenkins documentation", href: "https://www.jenkins.io/doc/" },
      {
        title: "Jenkins Pipeline",
        href: "https://www.jenkins.io/doc/book/pipeline/",
      },
    ],
  },
];
export const roadmapHref = (slug: string) => `/preview/roadmap/${slug}`;
