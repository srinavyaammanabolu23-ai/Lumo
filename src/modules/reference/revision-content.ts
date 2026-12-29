export const variableRevision = [
  {
    title: "A name for a value",
    point:
      "A variable is a name that refers to a value. Use that name when you need the information again.",
    example:
      "On a game screen, ‘Player’s score’ identifies the information, while 10 is its current value. The label represents the name; the number represents the value.",
  },
  {
    title: "Values can change",
    point:
      "The same variable name can refer to a different value later. Updating one name does not change every other name.",
    example:
      "The player earns 5 points. The score becomes 15, but the score name is the same. Reading it now gives 15 rather than the previous 10.",
  },
  {
    title: "The value has a type",
    point:
      "A value might be a whole number, a decimal number, text or a true/false answer. In Python, the type belongs to the value.",
    example:
      "The game score 15 is a whole number, a player name is text, and whether the game has ended is a true/false value. Each represents different information in the same game.",
  },
  {
    title: "Choose meaningful names",
    point:
      "Use clear names that explain the information. Python names are case-sensitive, cannot start with a digit, and cannot contain spaces or be reserved keywords.",
    example:
      "A name that clearly describes the player’s score helps distinguish it from the number of lives. A name must also follow Python’s naming rules.",
  },
  {
    title: "Read before updating",
    point:
      "Understand what a value represents and how it changes. You must give a name a value before trying to read it.",
    example:
      "Give the score its starting value of 10 before adding the 5 earned points. Without a starting value, the game cannot read a score to calculate the new total.",
  },
] as const;
export type QuickQuestion = {
  id: string;
  question: string;
  options: readonly string[];
  correct: number;
  explanation: string;
};
export const variableQuestions: readonly QuickQuestion[] = [
  {
    id: "purpose",
    question: "What is the main purpose of a variable?",
    options: [
      "Refer to a value using a name",
      "Make every value permanent",
      "Replace all program instructions",
    ],
    correct: 0,
    explanation:
      "A variable gives a name to a value so a program can refer to it.",
  },
  {
    id: "update",
    question:
      "Your remaining budget changes after a purchase. What can change?",
    options: [
      "The value referred to by the budget variable",
      "Only the name of the app",
      "Nothing: variables can never change",
    ],
    correct: 0,
    explanation:
      "The same name can refer to a new budget value after a purchase.",
  },
  {
    id: "text",
    question: "Which information is naturally represented as text?",
    options: [
      "A customer’s name",
      "The number of items",
      "Whether delivery is complete",
    ],
    correct: 0,
    explanation:
      "A name is text; a count is usually a whole number and a completion flag is true or false.",
  },
  {
    id: "names",
    question: "Why choose a meaningful variable name?",
    options: [
      "It helps people understand the information",
      "It guarantees a correct result",
      "It prevents the value from changing",
    ],
    correct: 0,
    explanation:
      "Clear names communicate meaning; they do not replace correct logic.",
  },
  {
    id: "flag",
    question: "What kind of value suits ‘Has the order arrived?’",
    options: [
      "A true/false value",
      "Only a customer name",
      "Always a decimal price",
    ],
    correct: 0,
    explanation:
      "A yes/no condition can be represented by a boolean: true or false.",
  },
  {
    id: "count",
    question: "What kind of value suits the number of tickets booked?",
    options: ["A whole number", "A street address", "A customer’s name"],
    correct: 0,
    explanation: "A count of tickets is normally a whole number.",
  },
  {
    id: "case",
    question: "How does Python treat uppercase and lowercase letters in names?",
    options: [
      "They can make names different",
      "They are always interchangeable",
      "Uppercase letters are never allowed",
    ],
    correct: 0,
    explanation:
      "Python names are case-sensitive: differences in letter case matter.",
  },
  {
    id: "read",
    question: "What should happen before you read a variable’s value?",
    options: [
      "Give the name a value",
      "Delete all other variables",
      "Rename the programming language",
    ],
    correct: 0,
    explanation:
      "Reading a name before it has been given a value causes an error.",
  },
  {
    id: "type",
    question: "In Python, what has the type: the name or the value?",
    options: [
      "The value referred to by the name",
      "The name is permanently limited to one type",
      "Neither names nor values have types",
    ],
    correct: 0,
    explanation:
      "Python values have types; a name can be rebound to a value of a different type.",
  },
  {
    id: "apply",
    question: "Which is a useful real-world use of variables?",
    options: [
      "Remembering a score and updating it as a player earns points",
      "Making all scores impossible to change",
      "Avoiding the need to understand a problem",
    ],
    correct: 0,
    explanation:
      "Variables help track changing information, such as scores, quantities and budgets.",
  },
];

// Different correct positions avoid a repeated-position answer pattern.
export function questionsForMinutes(minutes: 5 | 10): QuickQuestion[] {
  return variableQuestions.slice(0, minutes).map((question, index) => {
    const shift = index % question.options.length;
    return {
      ...question,
      options: [
        ...question.options.slice(shift),
        ...question.options.slice(0, shift),
      ],
      correct:
        (question.correct - shift + question.options.length) %
        question.options.length,
    };
  });
}
export function quickTestResult(
  questions: readonly QuickQuestion[],
  answers: Readonly<Record<string, number>>,
) {
  return {
    correct: questions.filter(
      (question) => answers[question.id] === question.correct,
    ).length,
    unanswered: questions.filter(
      (question) => answers[question.id] === undefined,
    ).length,
    total: questions.length,
  };
}
