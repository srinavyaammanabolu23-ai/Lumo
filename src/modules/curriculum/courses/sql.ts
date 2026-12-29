import { buildCourse, type TopicSeed } from "../course-types";
const scores =
  "CREATE TABLE scores (name TEXT, points INTEGER);\nINSERT INTO scores VALUES ('Ari', 7), ('Bela', 9), ('Chen', 4);\n";
const teams =
  "CREATE TABLE results (team TEXT, points INTEGER);\nINSERT INTO results VALUES ('Blue', 7), ('Blue', 9), ('Red', 4);\n";
const topics: TopicSeed[] = [
  {
    slug: "introduction",
    title: "Tables & SELECT",
    explanation:
      "SQL expresses operations on relational data. A table has rows and named columns. SELECT produces a result containing the requested expressions or columns. These examples use PostgreSQL-compatible syntax; SQL dialects can differ.",
    code: "SELECT 7 + 2 AS total;",
    output: "9",
    wrongOutputs: ["7 + 2", "72", "total"],
    terms: [
      ["Table", "A relation organized into rows and columns"],
      ["Column", "A named field in a table or result"],
      ["SELECT", "Produces a result from expressions or data"],
    ],
    steps: [
      "Choose the expression to calculate",
      "Evaluate it in SELECT",
      "Return the result with its column name",
    ],
    check: [
      "What does AS total name?",
      "The result column",
      "A new database",
      "The numeric value 7",
      "7 + 2 produces 9; AS total names the output column rather than changing the value.",
    ],
    tasks: [
      [
        "Select 4 + 6 with the column name total.",
        "SELECT 4 + 6 AS total;",
        ["Use numeric addition", "Name the result column"],
      ],
      [
        "Select the text Hello as greeting.",
        "SELECT 'Hello' AS greeting;",
        ["Use single quotes for text", "Use a column alias"],
      ],
    ],
    story: [
      "Ask a ledger for a named result",
      "A clerk asks a ledger to calculate seven plus two and label the answer total.",
      [
        ["Specify the calculation.", "SELECT describes the result needed."],
        ["Calculate the value 9.", "An expression produces the value."],
        [
          "Label the result column total.",
          "An alias identifies the output column, not a different number.",
        ],
      ],
      "Explain SELECT and a column alias using the ledger result.",
    ],
  },
  {
    slug: "filtering",
    title: "WHERE & filtering",
    explanation:
      "WHERE keeps only rows whose condition is true. It does not delete other rows from the table. Comparisons select the intended data; NULL requires IS NULL or IS NOT NULL rather than ordinary equality.",
    code: scores + "SELECT name FROM scores WHERE points >= 9;",
    output: "Bela",
    wrongOutputs: ["Ari", "Chen", "All three names"],
    terms: [
      ["WHERE", "Filters rows using a condition"],
      ["Predicate", "A condition evaluated for each row"],
      ["NULL", "Represents an absent or unknown value"],
    ],
    steps: [
      "Read the source rows",
      "Test points >= 9 for each row",
      "Return only the matching name",
    ],
    check: [
      "Does WHERE remove unmatched rows from the source table?",
      "No, it filters this query's result",
      "Yes, it deletes them",
      "Only if the condition uses >=",
      "Only Bela has points at least 9, so the result is Bela; the other source rows remain stored.",
    ],
    tasks: [
      [
        "Using scores, select names whose points are at least 7.",
        scores + "SELECT name FROM scores WHERE points >= 7 ORDER BY name;",
        ["Filter on points", "Result includes Ari and Bela"],
      ],
      [
        "Using scores, select Chen's points by name.",
        scores + "SELECT points FROM scores WHERE name = 'Chen';",
        ["Compare text using a quoted literal", "The result is 4"],
      ],
    ],
    story: [
      "Read only the ledger rows meeting a rule",
      "A scoreboard ledger contains Ari 7, Bela 9 and Chen 4. You ask for scores of at least 9.",
      [
        [
          "Inspect each stored row.",
          "The predicate is evaluated against row values.",
        ],
        ["Keep only Bela in this result.", "WHERE filters the query output."],
        [
          "Leave every original ledger row intact.",
          "Filtering is not deletion or mutation of the source.",
        ],
      ],
      "Explain WHERE using the selected result and unchanged ledger.",
    ],
  },
  {
    slug: "sorting",
    title: "ORDER BY & LIMIT",
    explanation:
      "ORDER BY requests a result ordering; without it, row order is not guaranteed. DESC sorts descending. LIMIT bounds the returned row count in these examples. When tied values matter, add a deterministic secondary sort key.",
    code:
      scores +
      "SELECT name FROM scores ORDER BY points DESC, name ASC LIMIT 1;",
    output: "Bela",
    wrongOutputs: ["Chen", "Ari", "All three names"],
    terms: [
      ["ORDER BY", "Requests a particular ordering of result rows"],
      ["DESC", "Sorts from larger values toward smaller ones"],
      ["LIMIT", "Restricts how many result rows are returned"],
    ],
    steps: [
      "Read the candidate rows",
      "Order by score descending and name for ties",
      "Return only the first row",
    ],
    check: [
      "Is a SELECT result always returned in insertion order?",
      "No, request order with ORDER BY",
      "Yes, insertion order is guaranteed",
      "Only if names are text",
      "Bela's 9 is the highest score; ordering puts it first and LIMIT 1 returns only that row.",
    ],
    tasks: [
      [
        "Return the lowest-scoring name from scores.",
        scores +
          "SELECT name FROM scores ORDER BY points ASC, name ASC LIMIT 1;",
        ["Use ascending score order", "Chen is returned"],
      ],
      [
        "Return the two highest-scoring names with deterministic ties.",
        scores +
          "SELECT name FROM scores ORDER BY points DESC, name ASC LIMIT 2;",
        ["Use a secondary name key", "Return Bela then Ari"],
      ],
    ],
    story: [
      "Sort score cards before taking the top one",
      "Three score cards show 7, 9 and 4. You need the highest-scoring player.",
      [
        [
          "Arrange the cards from high to low.",
          "ORDER BY establishes the desired result order.",
        ],
        [
          "Use names to resolve any ties.",
          "A secondary key makes tied results deterministic.",
        ],
        [
          "Take just the first card.",
          "LIMIT 1 restricts the number of returned rows.",
        ],
      ],
      "Explain why choosing a top result requires sorting before limiting.",
    ],
  },
  {
    slug: "aggregates",
    title: "COUNT, SUM & aggregates",
    explanation:
      "An aggregate combines multiple row values into a result. SUM totals numeric values. COUNT(*) counts rows; COUNT(column) counts non-NULL column values. Many aggregates ignore NULL input values.",
    code: scores + "SELECT SUM(points) AS total FROM scores;",
    output: "20",
    wrongOutputs: ["3", "9", "794"],
    terms: [
      ["Aggregate", "Combines values from multiple rows into a result"],
      ["SUM", "Adds non-NULL numeric values"],
      ["COUNT(*)", "Counts rows in the input group"],
    ],
    steps: [
      "Read the points from the source rows",
      "Combine them using SUM",
      "Return the single total",
    ],
    check: [
      "What does COUNT(*) return for the three scores rows?",
      "3",
      "20",
      "9",
      "SUM adds 7, 9 and 4 to get 20; COUNT(*) counts the three rows instead.",
    ],
    tasks: [
      [
        "Count all scores rows.",
        scores + "SELECT COUNT(*) FROM scores;",
        ["Count rows, not points", "The result is 3"],
      ],
      [
        "Compute the sum of points for rows with points at least 7.",
        scores + "SELECT SUM(points) FROM scores WHERE points >= 7;",
        ["Filter before aggregation", "The result is 16"],
      ],
    ],
    story: [
      "Count score cards or add their points",
      "A desk has three cards with values 7, 9 and 4.",
      [
        [
          "Gather the relevant cards.",
          "An aggregate operates on the input rows.",
        ],
        ["Add their values for a points total.", "SUM produces 20."],
        [
          "Count the cards for an entry count.",
          "COUNT(*) produces 3, which answers a different question.",
        ],
      ],
      "Explain why SUM and COUNT return different results for the same cards.",
    ],
  },
  {
    slug: "groups",
    title: "GROUP BY & HAVING",
    explanation:
      "GROUP BY partitions rows by key before computing per-group aggregates. WHERE filters individual rows before grouping; HAVING filters aggregate groups afterward. Select grouped columns or aggregate expressions to describe each group.",
    code:
      teams +
      "SELECT SUM(points) FROM results WHERE team = 'Blue' GROUP BY team;",
    output: "16",
    wrongOutputs: ["20", "2", "9"],
    terms: [
      ["GROUP BY", "Partitions rows into groups sharing a key"],
      ["Group aggregate", "Combines values within one group"],
      ["HAVING", "Filters groups after aggregation"],
    ],
    steps: [
      "Select the input rows",
      "Group rows by their team",
      "Compute and optionally filter group totals",
    ],
    check: [
      "Which clause filters an aggregate team total?",
      "HAVING",
      "WHERE SUM(points) directly",
      "ORDER BY alone",
      "Blue's 7 and 9 total 16. HAVING can test that group total after aggregation; WHERE filters input rows.",
    ],
    tasks: [
      [
        "Return each team's total, ordered by team.",
        teams +
          "SELECT team, SUM(points) FROM results GROUP BY team ORDER BY team;",
        ["Group by team", "Blue totals 16 and Red totals 4"],
      ],
      [
        "Return only teams whose total exceeds 10.",
        teams +
          "SELECT team, SUM(points) FROM results GROUP BY team HAVING SUM(points) > 10;",
        ["Use HAVING on the aggregate", "Only Blue remains"],
      ],
    ],
    story: [
      "Sort score cards into team piles",
      "Blue has scores 7 and 9; Red has score 4. You need totals per team.",
      [
        [
          "Make one pile per team.",
          "GROUP BY partitions input rows by the team key.",
        ],
        [
          "Add each pile separately.",
          "An aggregate produces 16 for Blue and 4 for Red.",
        ],
        [
          "Keep piles whose totals exceed 10.",
          "HAVING filters the group results, not each original card.",
        ],
      ],
      "Explain grouping and HAVING using the piles and their totals.",
    ],
  },
  {
    slug: "joins",
    title: "JOIN & related tables",
    explanation:
      "A join combines rows from tables using a relationship condition. INNER JOIN returns matching combinations. LEFT JOIN keeps left rows even without a match, filling the right-side values with NULL. Multiple matches can produce multiple result rows.",
    code: "CREATE TABLE players (id INTEGER, name TEXT);\nCREATE TABLE points (player_id INTEGER, score INTEGER);\nINSERT INTO players VALUES (1, 'Ari');\nINSERT INTO points VALUES (1, 7);\nSELECT name FROM players JOIN points ON players.id = points.player_id;",
    output: "Ari",
    wrongOutputs: ["7", "1", "No rows"],
    terms: [
      ["JOIN", "Combines related rows from different tables"],
      ["Join condition", "Specifies which row combinations match"],
      ["LEFT JOIN", "Keeps left rows even when no right row matches"],
    ],
    steps: [
      "Choose the two related tables",
      "Match rows using the id relationship",
      "Read the selected data from matched rows",
    ],
    check: [
      "Does INNER JOIN keep a player with no matching points row?",
      "No, only matching combinations are returned",
      "Yes, every player is always kept",
      "It creates a points row automatically",
      "Player id 1 matches player_id 1, so Ari is returned. An inner join does not invent a missing match.",
    ],
    tasks: [
      [
        "Write a join selecting player names and scores using id and player_id.",
        "SELECT players.name, points.score\nFROM players JOIN points ON players.id = points.player_id;",
        ["Use the matching id relationship", "Select fields from both tables"],
      ],
      [
        "Keep every player, even without a points row.",
        "SELECT players.name, points.score\nFROM players LEFT JOIN points ON players.id = points.player_id;",
        ["Use LEFT JOIN", "An unmatched score is NULL"],
      ],
    ],
    story: [
      "Connect name cards and score cards by player id",
      "One desk keeps player names by id; another keeps scores with the same player id.",
      [
        [
          "Read the relationship key.",
          "The join condition identifies related rows.",
        ],
        [
          "Match id 1 on both desks.",
          "The matching rows provide Ari's name and score.",
        ],
        [
          "Decide how to treat a missing score card.",
          "An inner join omits an unmatched player; a left join can retain the name with NULL score.",
        ],
      ],
      "Explain a join and the inner/left distinction using the two desks.",
    ],
  },
  {
    slug: "changes",
    title: "INSERT, UPDATE & DELETE",
    explanation:
      "INSERT adds rows, UPDATE changes matching rows and DELETE removes matching rows. A WHERE clause limits affected rows for UPDATE or DELETE. Omitting it can affect every row. A SELECT can inspect the changed data; production changes need deliberate transaction and authorization controls.",
    code:
      scores +
      "UPDATE scores SET points = points + 1 WHERE name = 'Ari';\nSELECT points FROM scores WHERE name = 'Ari';",
    output: "8",
    wrongOutputs: ["7", "1", "10"],
    terms: [
      ["INSERT", "Adds rows to a table"],
      ["UPDATE", "Changes existing matching rows"],
      ["DELETE", "Removes matching rows"],
    ],
    steps: [
      "Identify the row to change",
      "Apply the scoped update",
      "Select the changed value to inspect it",
    ],
    check: [
      "What can UPDATE without WHERE affect?",
      "Every row in the table",
      "Only the first row always",
      "No rows ever",
      "The scoped update changes Ari's 7 to 8. Omitting WHERE would let the update affect all rows.",
    ],
    tasks: [
      [
        "Insert a scores row named Dia with points 5.",
        "INSERT INTO scores (name, points) VALUES ('Dia', 5);",
        ["Name the target columns", "Use a quoted text value"],
      ],
      [
        "Delete only Chen's scores row.",
        "DELETE FROM scores WHERE name = 'Chen';",
        ["Scope the operation with WHERE", "Other players remain"],
      ],
    ],
    story: [
      "Edit one named ledger entry",
      "A ledger has scores for three players. Ari earns one more point.",
      [
        ["Locate Ari's row.", "A condition scopes the intended change."],
        ["Change 7 to 8.", "UPDATE changes the stored value."],
        [
          "Leave the other rows unchanged.",
          "The condition prevents an accidental change to the entire ledger.",
        ],
      ],
      "Explain why UPDATE and DELETE need a deliberate scope.",
    ],
  },
  {
    slug: "constraints",
    title: "Keys & constraints",
    explanation:
      "A primary key uniquely identifies each row and cannot be NULL. A foreign key enforces an allowed relationship with referenced data. Constraints reject incompatible writes; they do not replace application authorization or all validation.",
    code: "CREATE TABLE players (id INTEGER PRIMARY KEY, name TEXT);\nINSERT INTO players VALUES (1, 'Ari');\nINSERT INTO players VALUES (1, 'Bela');",
    predictionPrompt: "What happens to the second insert into this same table?",
    output: "Duplicate key rejected",
    wrongOutputs: [
      "Both rows use id 1",
      "Ari is automatically renamed",
      "The table disappears",
    ],
    terms: [
      ["Primary key", "A unique non-NULL identifier for a row"],
      ["Foreign key", "Enforces a relationship to referenced keys"],
      ["Constraint", "A database rule that rejects incompatible data"],
    ],
    steps: [
      "Define the table's primary-key rule",
      "Insert the first unique id",
      "Reject a second row with that same id",
    ],
    check: [
      "Can a primary-key value identify two rows in the same table?",
      "No, it must be unique",
      "Yes, if names differ",
      "Yes, when the id is 1",
      "The second insert reuses primary key 1, so that duplicate write is rejected even though the name differs.",
    ],
    tasks: [
      [
        "Create a players table with primary-key id and a required name.",
        "CREATE TABLE players (id INTEGER PRIMARY KEY, name TEXT NOT NULL);",
        ["Use PRIMARY KEY", "Require the name with NOT NULL"],
      ],
      [
        "Create points referencing players.id.",
        "CREATE TABLE points (player_id INTEGER REFERENCES players(id), score INTEGER NOT NULL);",
        [
          "Reference an existing players table",
          "Use a foreign-key relationship",
        ],
      ],
    ],
    story: [
      "Each player badge needs a unique id",
      "A registration desk assigns badge 1 to Ari. Someone then tries to assign the same badge id to Bela.",
      [
        [
          "Define uniqueness for badge ids.",
          "A primary key identifies one row without ambiguity.",
        ],
        ["Accept Ari's unused id.", "The first row satisfies the rule."],
        [
          "Reject Bela's duplicate id.",
          "The constraint protects uniqueness instead of silently replacing Ari.",
        ],
      ],
      "Explain a primary key and a rejected constraint using the player badges.",
    ],
  },
];
export const sqlCourse = buildCourse(
  {
    slug: "sql",
    title: "SQL",
    kind: "Database query language",
    tone: "orange",
    description:
      "Read, filter, group, relate and deliberately update table data.",
    recommendedBefore:
      "No programming language prerequisite; these examples use PostgreSQL-compatible SQL.",
    sources: [
      {
        title: "PostgreSQL SQL tutorial",
        href: "https://www.postgresql.org/docs/current/tutorial.html",
      },
    ],
  },
  topics,
);
