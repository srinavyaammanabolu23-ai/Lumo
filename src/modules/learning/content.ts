import {
  validateActivity,
  type PredictionActivity,
  type Token,
} from "../activities/schema";

export const topicVersion = 1;
export const topicId = "python-for-each";
export const topicTitle = "For each item, repeat an action";

const parcelTokens: Token[] = [
  { id: "book", label: "Book", symbol: "▤", tone: "lavender" },
  { id: "mug", label: "Mug", symbol: "◡", tone: "peach" },
  { id: "plant", label: "Plant", symbol: "✳", tone: "sage" },
];
export const introModel = {
  tokens: parcelTokens,
  collection: ["book", "mug", "plant"],
  results: ["book", "mug", "plant"],
  action: "Pack the item",
  processed: 0,
};

const activities: PredictionActivity[] = [
  {
    id: "next-item",
    version: 1,
    kind: "next",
    phase: "play",
    title: "What comes next?",
    eyebrow: "01 / Next Item · Warm-up",
    prompt: "The book is packed. Which item will we pack next?",
    context: "Follow the collection from left to right. One item, one action.",
    action: "Pack the item",
    tokens: parcelTokens,
    collection: ["book", "mug", "plant"],
    results: ["book", "mug", "plant"],
    processed: 1,
    choices: ["plant", "book", "mug"],
    expected: ["mug"],
    hints: [
      "Look at the item immediately after the book.",
      "The process advances one position each time. It does not choose by size or type.",
    ],
    feedback: {
      success: "Yes — the mug follows the book in this collection.",
      retry:
        "Check the order of the collection. We move one position forward after packing the book.",
    },
    explanation:
      "The book is first, the mug is second, and the plant is third. After one action on the book, the next action is on the mug. The same packing action repeats for each item.",
  },
  {
    id: "complete-result",
    version: 1,
    kind: "result",
    phase: "play",
    title: "Build the result",
    eyebrow: "02 / Complete Result · Think",
    prompt:
      "Make one label for each item. What will the full row of labels look like?",
    context:
      "Tap the labels in the order you expect. You can use a label more than once.",
    action: "Print its label",
    tokens: [
      { id: "tea", label: "Tea", symbol: "◡", tone: "sage" },
      { id: "bread", label: "Bread", symbol: "▱", tone: "peach" },
      { id: "apple", label: "Apple", symbol: "●", tone: "pink" },
    ],
    collection: ["tea", "bread", "apple"],
    results: ["tea", "bread", "apple"],
    processed: 0,
    choices: ["apple", "tea", "bread"],
    expected: ["tea", "bread", "apple"],
    hints: [
      "Start with the first item in the collection, not the first choice below.",
      "Each item produces one label. Keep the original order as you build the row.",
    ],
    feedback: {
      success: "Your labels follow every item, in order.",
      retry:
        "Compare your row with the collection, one position at a time. Every item needs one label in the same order.",
    },
    explanation:
      "Tea produces a Tea label, then Bread produces a Bread label, then Apple produces an Apple label. The action repeats three times, giving three labels in that order.",
  },
  {
    id: "change-collection",
    version: 1,
    kind: "change",
    phase: "play",
    title: "One small change…",
    eyebrow: "03 / Change the Collection · Apply",
    prompt: "We added another Sun card. Predict the new row of stamps.",
    context:
      "Compare the two collections. A repeated item still has its own turn.",
    action: "Stamp its shape",
    tokens: [
      { id: "moon", label: "Moon", symbol: "☾", tone: "lavender" },
      { id: "sun", label: "Sun", symbol: "☀", tone: "peach" },
      { id: "star", label: "Star", symbol: "☆", tone: "blue" },
    ],
    before: ["moon", "sun", "star"],
    initialResponse: ["moon", "sun", "star"],
    collection: ["moon", "sun", "sun", "star"],
    results: ["moon", "sun", "sun", "star"],
    processed: 0,
    choices: ["star", "sun", "moon"],
    expected: ["moon", "sun", "sun", "star"],
    hints: [
      "Count positions in the new collection, including the repeated card.",
      "The action happens for each position. Matching labels do not merge two positions into one.",
    ],
    feedback: {
      success: "Both Sun cards get a turn — the new row has four stamps.",
      retry:
        "A repeated value is still another item. Compare each position in the changed collection with your stamps.",
    },
    explanation:
      "The new collection contains Moon, Sun, Sun, Star. The action visits all four positions, so Sun is stamped twice. A loop does not automatically remove repeated values.",
  },
  {
    id: "recall-greetings",
    version: 1,
    kind: "result",
    phase: "recall",
    title: "A new action, the same idea",
    eyebrow: "Recall 01 / Say hello",
    prompt: "For each name, write a greeting. Predict the greetings in order.",
    context: "New collection, new action. Try this before opening a hint.",
    action: "Write Hello + name",
    tokens: [
      { id: "ari", label: "Ari", symbol: "A", tone: "blue" },
      { id: "nia", label: "Nia", symbol: "N", tone: "pink" },
      { id: "hello-ari", label: "Hello Ari", symbol: "↗", tone: "blue" },
      { id: "hello-nia", label: "Hello Nia", symbol: "↗", tone: "pink" },
    ],
    collection: ["nia", "ari"],
    results: ["hello-nia", "hello-ari"],
    processed: 0,
    choices: ["hello-ari", "hello-nia"],
    expected: ["hello-nia", "hello-ari"],
    hints: [
      "Start with the first name, even if the greeting choices are in a different order.",
      "Apply the greeting action to one name, then move to the next name.",
    ],
    feedback: {
      success: "You transferred the idea to a different action.",
      retry:
        "The action changes each name into a greeting, but it keeps the order of the names.",
    },
    explanation:
      "Nia is first, so the first result is Hello Nia. Ari is second, so the next result is Hello Ari. The action can change an item into a result without changing the order of processing.",
  },
  {
    id: "recall-empty",
    version: 1,
    kind: "result",
    phase: "recall",
    title: "What if there are no items?",
    eyebrow: "Recall 02 / An empty collection",
    prompt:
      "Send one reminder for each task. There are no tasks today. What is the result?",
    context:
      "An empty collection has zero items. Think about what starts each action.",
    action: "Send a reminder",
    tokens: [
      { id: "reminder", label: "Reminder", symbol: "↗", tone: "peach" },
      { id: "error", label: "Error", symbol: "!", tone: "lavender" },
    ],
    collection: [],
    results: [],
    processed: 0,
    choices: ["reminder", "error"],
    expected: [],
    hints: [
      "An action needs an item to act on. How many items are here?",
      "No tasks means there is no first item. Does anything need a reminder?",
    ],
    feedback: {
      success: "Exactly. No items means no repeated actions.",
      retry:
        "There is no task to process. An empty collection does not create a reminder or an error by itself.",
    },
    explanation:
      "With zero tasks, the repeated action happens zero times. Nothing is added to the result. An empty collection is a valid input, not a failure.",
  },
  {
    id: "practice-removal",
    version: 1,
    kind: "change",
    phase: "practice",
    title: "Apply it to a playlist",
    eyebrow: "Optional / Your turn",
    prompt:
      "One track was removed. Predict the titles that will be displayed now.",
    context:
      "For each track, display its title. Nothing is executed here — you are reasoning about the result.",
    action: "Display the title",
    tokens: [
      { id: "dawn", label: "Dawn", symbol: "♪", tone: "peach" },
      { id: "rain", label: "Rain", symbol: "♫", tone: "blue" },
      { id: "dusk", label: "Dusk", symbol: "♩", tone: "lavender" },
    ],
    before: ["dawn", "rain", "dusk"],
    initialResponse: ["dawn", "rain", "dusk"],
    collection: ["dawn", "dusk"],
    results: ["dawn", "dusk"],
    processed: 0,
    choices: ["rain", "dusk", "dawn"],
    expected: ["dawn", "dusk"],
    hints: [
      "Compare the original playlist with the new one.",
      "Only items still in the new collection get a turn. Keep their remaining order.",
    ],
    feedback: {
      success: "Your prediction follows the changed playlist.",
      retry:
        "Use the new collection. Removing a track removes its action, while the other tracks keep their order.",
    },
    explanation:
      "Rain was removed, leaving Dawn followed by Dusk. The display action happens for those two remaining tracks, so there are two titles in the result.",
  },
];

export const topicActivities = activities.map(validateActivity);
export const requiredActivities = topicActivities.filter(
  (activity) => activity.phase !== "practice",
);
export function activityById(id: string) {
  return topicActivities.find((activity) => activity.id === id);
}
