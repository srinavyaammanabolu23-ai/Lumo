export const gameModes = [
  {
    id: "match",
    index: 0,
    title: "Concept Match",
    action: "Play Concept Match",
    description:
      "Connect three terms with their meanings. Find the pairs and make the idea click.",
    icon: "book",
    tone: "violet",
  },
  {
    id: "sequence",
    index: 1,
    title: "Step Builder",
    action: "Play Step Builder",
    description:
      "Put the steps in order. Build, undo and try again until the sequence fits.",
    icon: "notes",
    tone: "pink",
  },
  {
    id: "predict",
    index: 2,
    title: "Predict the Result",
    action: "Play Predict the Result",
    description:
      "Think through a small situation and choose what happens next. See why the answer works.",
    icon: "bolt",
    tone: "blue",
  },
] as const;
export type GameMode = (typeof gameModes)[number];
export function gameHref(
  topic: string,
  game: GameMode["id"],
  course = "python",
) {
  return `/preview/games/${course}/${topic}/${game}`;
}
