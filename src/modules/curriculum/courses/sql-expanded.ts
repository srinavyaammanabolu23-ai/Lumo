import { unit } from "./extended";
import type { TopicSeed } from "../course-types";
const sales =
  "CREATE TABLE sales(id INTEGER PRIMARY KEY, team TEXT, amount INTEGER);\nINSERT INTO sales VALUES (1,'Blue',7),(2,'Blue',9),(3,'Red',4);\n";
export const sqlAdditions: TopicSeed[] = [
  unit(
    "schema-types",
    "Schema design & column types",
    "Intermediate",
    "A schema names tables, columns, data types and constraints. Choose types matching the stored meaning rather than encoding everything as text. SQL dialects differ in type enforcement and conversions. Integer minor units can simplify small price examples; production precision and ranges must follow the domain requirements.",
    [
      "CREATE TABLE items(id INTEGER PRIMARY KEY,quantity INTEGER NOT NULL,price INTEGER NOT NULL); INSERT INTO items VALUES(1,3,5); SELECT quantity*price AS total FROM items WHERE id=1;",
      "15",
      "8",
      "3",
      "5",
    ],
    [
      ["Schema", "The definitions of tables, columns and constraints"],
      ["Column type", "The intended representation of a stored field"],
      ["Constraint", "A rule enforced on stored data"],
    ],
    [
      "Define the structured table",
      "Insert a valid item",
      "Compute from the typed fields",
    ],
    [
      "Should quantity and price always be stored as unrelated text?",
      "No, choose representations matching their meaning",
      "Yes, types never matter",
      "Only for small tables",
      "Three units priced at five produce total fifteen; constraints and dialect-specific type rules still need testing.",
    ],
    [
      [
        "Create a named product table with a positive quantity rule.",
        "CREATE TABLE products(id INTEGER PRIMARY KEY,name TEXT NOT NULL,quantity INTEGER NOT NULL CHECK(quantity>=0));",
        ["Choose deliberate types", "Enforce the stated quantity constraint"],
      ],
      [
        "Select total units from that table.",
        "SELECT COALESCE(SUM(quantity),0) AS units FROM products;",
        [
          "Define empty-table behavior",
          "Separate row count from quantity total",
        ],
      ],
    ],
    [
      "A register gives each field a meaning",
      "A stock card contains identifier one, quantity three and price five.",
      [
        ["Name each field.", "The schema expresses the stored structure."],
        [
          "Choose meaningful representations.",
          "Types and constraints describe permitted values.",
        ],
        [
          "Calculate the stock value.",
          "Structured fields support a defined computation.",
        ],
      ],
      "Explain a schema as a register's field definitions and rules.",
    ],
  ),
  unit(
    "null",
    "NULL & three-valued conditions",
    "Intermediate",
    "NULL represents a missing or unknown value, not zero or an empty string. Comparisons with NULL generally produce unknown, so use IS NULL or IS NOT NULL. WHERE retains true conditions rather than unknown ones. COALESCE supplies a deliberate fallback when that fits the domain; it should not hide errors indiscriminately.",
    ["SELECT COALESCE(NULL,7) AS value;", "7", "0", "null", "false"],
    [
      ["NULL", "A missing or unknown value"],
      ["IS NULL", "A condition explicitly testing for a missing value"],
      ["COALESCE", "Returns the first non-null supplied value"],
    ],
    [
      "Recognize the missing value",
      "Choose the intended fallback",
      "Return the non-null result",
    ],
    [
      "Which condition tests for a missing score?",
      "score IS NULL",
      "score = NULL",
      "score = 0",
      "COALESCE chooses seven as the first non-null value; zero would have a different meaning.",
    ],
    [
      [
        "Select records with missing contact text.",
        "SELECT id FROM contacts WHERE phone IS NULL;",
        ["Use IS NULL", "Do not confuse absence with an empty string"],
      ],
      [
        "Provide a deliberate display fallback.",
        "SELECT COALESCE(label,'Untitled') AS label FROM items;",
        [
          "Document the fallback meaning",
          "Do not replace valid present values",
        ],
      ],
    ],
    [
      "A form has an unfilled field",
      "A report card has no score recorded yet.",
      [
        [
          "Keep missing distinct from zero.",
          "NULL represents absence or unknown data.",
        ],
        ["Test absence explicitly.", "IS NULL identifies the missing value."],
        [
          "Use a suitable fallback for display.",
          "COALESCE chooses a deliberate non-null result.",
        ],
      ],
      "Explain why a missing score is different from a recorded zero.",
    ],
  ),
  unit(
    "subqueries",
    "Subqueries & correlated lookup",
    "Intermediate",
    "A subquery supplies a result to another query. A scalar subquery must fit the scalar context, while EXISTS checks whether matching rows exist. Correlated subqueries refer to the outer row and need appropriate relationships and performance review. Understand null behavior when choosing IN or NOT IN.",
    [
      sales +
        "SELECT COUNT(*) AS count FROM sales WHERE amount>(SELECT AVG(amount) FROM sales);",
      "2",
      "3",
      "1",
      "0",
    ],
    [
      ["Subquery", "A query supplying data to another query"],
      ["Scalar result", "A single value used in an expression"],
      ["EXISTS", "Tests whether a matching query produces any rows"],
    ],
    [
      "Compute the average amount",
      "Compare each row with that result",
      "Count the rows above it",
    ],
    [
      "How many fixture amounts exceed the average?",
      "Two",
      "All three",
      "None",
      "The average is twenty divided by three; seven and nine exceed it.",
    ],
    [
      [
        "Select the row with the largest amount.",
        "SELECT id FROM sales WHERE amount=(SELECT MAX(amount) FROM sales);",
        ["Handle ties deliberately", "Use the aggregate's scalar result"],
      ],
      [
        "Find customers with an existing order.",
        "SELECT c.id FROM customers c WHERE EXISTS(SELECT 1 FROM orders o WHERE o.customer_id=c.id);",
        [
          "Use the relationship key",
          "EXISTS tests presence rather than a count value",
        ],
      ],
    ],
    [
      "Compare each sale with the overall benchmark",
      "The sales amounts are seven, nine and four.",
      [
        ["Calculate the benchmark.", "The inner query computes the average."],
        ["Compare each sale.", "The outer query uses that scalar result."],
        ["Count the qualifying sales.", "Two rows exceed the benchmark."],
      ],
      "Explain an inner query's result feeding an outer query's rule.",
    ],
  ),
  unit(
    "cte",
    "Common table expressions & query structure",
    "Intermediate",
    "WITH gives a query result a name within a statement. A CTE can clarify a multi-stage calculation; it is not automatically a permanent table or a performance optimization. Recursive CTEs need a terminating design and dialect-aware constraints. Keep each stage's columns and purpose explicit.",
    [
      sales +
        "WITH eligible AS (SELECT amount FROM sales WHERE team='Blue') SELECT SUM(amount) AS total FROM eligible;",
      "16",
      "20",
      "7",
      "9",
    ],
    [
      ["CTE", "A named query result within a statement"],
      ["Stage", "A logical part of the overall calculation"],
      ["Statement scope", "The lifetime of the CTE name for its query"],
    ],
    [
      "Name the eligible Blue rows",
      "Read that named result",
      "Aggregate the selected amounts",
    ],
    [
      "Does this CTE create a permanent database table?",
      "No, its name belongs to the statement",
      "Yes, always",
      "Only after SUM",
      "The named eligible stage contains amounts seven and nine, totaling sixteen.",
    ],
    [
      [
        "Name the high-sales stage and count it.",
        "WITH high_sales AS (SELECT id FROM sales WHERE amount>=7) SELECT COUNT(*) FROM high_sales;",
        ["Use a meaningful intermediate name", "Expect two"],
      ],
      [
        "Split totals from presentation with a CTE.",
        "WITH total AS (SELECT SUM(amount) AS value FROM sales) SELECT value FROM total;",
        [
          "Keep one clear purpose per stage",
          "Do not assume materialization without reviewing the database",
        ],
      ],
    ],
    [
      "Give an intermediate report tray a name",
      "A Blue-team tray holds sales seven and nine.",
      [
        [
          "Select the eligible tray contents.",
          "The CTE defines an intermediate result.",
        ],
        ["Refer to the tray by name.", "The outer query uses that result."],
        ["Total the tray values.", "The final stage returns sixteen."],
      ],
      "Explain CTE scope and staged calculations using named report trays.",
    ],
  ),
  unit(
    "set-operations",
    "UNION, INTERSECT & EXCEPT",
    "Intermediate",
    "Set operations combine compatible query outputs. UNION removes duplicate rows while UNION ALL retains them; INTERSECT selects shared rows and EXCEPT selects rows absent from the other result. Column counts and types must be compatible. Apply an explicit final ORDER BY when presentation order matters.",
    [
      "SELECT COUNT(*) AS count FROM (SELECT 1 AS id UNION SELECT 1 AS id UNION SELECT 2 AS id) AS combined;",
      "2",
      "3",
      "1",
      "0",
    ],
    [
      ["UNION", "Combines results while removing duplicate rows"],
      ["UNION ALL", "Combines results while retaining duplicate rows"],
      ["Compatible output", "Matching column structure for a set operation"],
    ],
    [
      "Combine the query outputs",
      "Remove repeated rows under UNION",
      "Count the resulting unique rows",
    ],
    [
      "Which operation retains repeated rows?",
      "UNION ALL",
      "UNION",
      "A primary key name",
      "The repeated one is removed by UNION, leaving two rows.",
    ],
    [
      [
        "Combine all rows from two compatible reports.",
        "SELECT id FROM current_items UNION ALL SELECT id FROM archived_items;",
        ["Keep compatible column meaning", "Duplicates remain"],
      ],
      [
        "Find IDs shared by both reports.",
        "SELECT id FROM current_items INTERSECT SELECT id FROM archived_items;",
        ["Match the output shape", "Define intended duplicate semantics"],
      ],
    ],
    [
      "Merge two guest lists with a duplicate guest",
      "The combined lists contain one, one and two.",
      [
        ["Combine the entries.", "A set operation joins query results."],
        ["Keep each row once with UNION.", "The repeated one is removed."],
        ["Count the unique guests.", "Two distinct rows remain."],
      ],
      "Compare UNION and UNION ALL using merged guest lists.",
    ],
  ),
  unit(
    "window-functions",
    "Window functions & ranked reports",
    "Advanced",
    "Window functions calculate across related rows while retaining row-level output. PARTITION BY chooses groups and window ORDER BY defines the calculation's order. ROW_NUMBER needs deterministic tie-breaking for stable numbering. A window frame controls which rows contribute to selected calculations; grouping and windowing have different shapes.",
    [
      sales +
        "SELECT position FROM (SELECT id,ROW_NUMBER() OVER(ORDER BY amount DESC,id) AS position FROM sales) AS ranked WHERE id=2;",
      "1",
      "2",
      "3",
      "9",
    ],
    [
      ["Window", "A related row set used for a row-level calculation"],
      ["Partition", "A group within the window calculation"],
      ["ROW_NUMBER", "Numbers rows in the stated window order"],
    ],
    [
      "Order rows with a tie-breaker",
      "Assign row numbers",
      "Read the selected row's position",
    ],
    [
      "Does windowing necessarily collapse rows like GROUP BY?",
      "No, it retains row-level results",
      "Yes, always one row",
      "Only without ORDER BY",
      "The amount-nine row ranks first under the stated descending order.",
    ],
    [
      [
        "Rank rows within each team deterministically.",
        "SELECT id,ROW_NUMBER() OVER(PARTITION BY team ORDER BY amount DESC,id) AS position FROM sales;",
        ["Specify partition and tie-breaker", "Keep row-level output"],
      ],
      [
        "Add a total beside every row.",
        "SELECT id,amount,SUM(amount) OVER() AS overall_total FROM sales;",
        [
          "The total is repeated without collapsing rows",
          "Understand the output shape",
        ],
      ],
    ],
    [
      "Add ranks beside individual score cards",
      "Cards keep their own IDs while receiving rank labels.",
      [
        [
          "Arrange cards by the stated rule.",
          "Window ordering controls numbering.",
        ],
        [
          "Write a rank on each card.",
          "The window function retains individual rows.",
        ],
        [
          "Read the highest card's rank.",
          "The amount-nine card has position one.",
        ],
      ],
      "Explain row-level window results versus a collapsed grouped summary.",
    ],
  ),
  unit(
    "transactions",
    "Transactions, commit & rollback",
    "Advanced",
    "A transaction groups related changes into one commit boundary. ROLLBACK cancels uncommitted changes; COMMIT makes the transaction's accepted changes durable under the database's guarantees. Isolation levels and concurrent transactions affect what is observed. Keep transactions purposeful and short, and handle failures rather than leaving a connection in an unknown transaction state.",
    [
      sales +
        "BEGIN; UPDATE sales SET amount=100 WHERE id=1; ROLLBACK; SELECT amount FROM sales WHERE id=1;",
      "7",
      "100",
      "0",
      "1",
    ],
    [
      ["Transaction", "A unit of work with a commit boundary"],
      ["Commit", "Accepts the transaction's changes"],
      ["Rollback", "Cancels uncommitted transaction changes"],
    ],
    [
      "Begin the change unit",
      "Perform the temporary update",
      "Rollback and read the original value",
    ],
    [
      "Does rollback keep this uncommitted value 100?",
      "No, it restores the prior transaction state",
      "Yes, updates always commit immediately",
      "Only after SELECT",
      "The rollback cancels the update and the amount remains seven.",
    ],
    [
      [
        "Commit a deliberate update.",
        "BEGIN; UPDATE sales SET amount=8 WHERE id=1; COMMIT;",
        [
          "Validate the intended row",
          "Handle errors before deciding to commit",
        ],
      ],
      [
        "Treat two related updates as one unit.",
        "BEGIN; UPDATE accounts SET balance=balance-5 WHERE id=1; UPDATE accounts SET balance=balance+5 WHERE id=2; COMMIT;",
        [
          "Validate funds and affected rows within the transaction",
          "Review isolation and failure rollback requirements",
        ],
      ],
    ],
    [
      "Approve or cancel a batch of register edits",
      "An amount-seven entry is temporarily changed to one hundred.",
      [
        ["Start the batch.", "The transaction defines the change boundary."],
        [
          "Make the tentative edit.",
          "The change is not yet accepted by commit.",
        ],
        ["Cancel the batch.", "Rollback leaves the original value seven."],
      ],
      "Explain atomic change boundaries using an approved or cancelled edit batch.",
    ],
  ),
  unit(
    "indexes-plans",
    "Indexes & query-plan reasoning",
    "Advanced",
    "An index supplies an additional access structure that can speed suitable queries while adding storage and write cost. Its value depends on data distribution and the query. EXPLAIN shows a planned strategy; measured execution and representative data are still needed. An index does not change the query's logical result or replace a required ORDER BY.",
    [
      sales +
        "CREATE INDEX sales_amount ON sales(amount); SELECT amount FROM sales WHERE id=1;",
      "7",
      "1",
      "0",
      "9",
    ],
    [
      ["Index", "An additional structure supporting selected access patterns"],
      ["Query plan", "The database's chosen strategy for executing a query"],
      ["Write cost", "Work required to maintain indexes when data changes"],
    ],
    [
      "Create the additional access structure",
      "Run the logically unchanged query",
      "Review the plan separately from the result",
    ],
    [
      "Does creating an index guarantee every query becomes faster?",
      "No, usefulness depends on workload and data",
      "Yes, always",
      "Only for empty tables",
      "The stored amount remains seven; index usefulness must be assessed with a representative plan and workload.",
    ],
    [
      [
        "Create an index for team lookup.",
        "CREATE INDEX sales_team ON sales(team);",
        ["Review selectivity and workload", "Avoid redundant indexes"],
      ],
      [
        "Inspect a query's planned strategy.",
        "EXPLAIN SELECT id FROM sales WHERE team='Blue';",
        [
          "Use the database's plan format",
          "Do not infer runtime improvement from the result alone",
        ],
      ],
    ],
    [
      "Add a directory beside a register",
      "A directory helps locate selected entries without rewriting their contents.",
      [
        [
          "Build the lookup directory.",
          "An index is an additional access structure.",
        ],
        ["Read the same record.", "Logical data remains unchanged."],
        [
          "Account for maintenance work.",
          "Writes must keep the additional structure current.",
        ],
      ],
      "Explain index benefits and costs using a register and its directory.",
    ],
  ),
  unit(
    "views",
    "Views & reusable query interfaces",
    "Advanced",
    "A normal view names a stored query definition rather than automatically storing its result. It can present a deliberate subset or shape of data. Permissions and updatability depend on the database and view design. Materialized views are a different feature requiring refresh policy; do not confuse them with normal views.",
    [
      sales +
        "CREATE VIEW blue_sales AS SELECT id,amount FROM sales WHERE team='Blue'; SELECT SUM(amount) AS total FROM blue_sales;",
      "16",
      "20",
      "7",
      "9",
    ],
    [
      ["View", "A named query interface over underlying data"],
      ["Underlying table", "The stored relation supplying view data"],
      [
        "Materialization",
        "Storing query results with a separate refresh requirement",
      ],
    ],
    [
      "Define the query interface",
      "Read the selected underlying rows",
      "Aggregate through the view",
    ],
    [
      "Is this normal view automatically a separately stored snapshot?",
      "No, it is a query definition",
      "Yes, never changes",
      "Only after SUM",
      "The view exposes Blue sales seven and nine; their sum is sixteen.",
    ],
    [
      [
        "Create a view exposing only report fields.",
        "CREATE VIEW report_sales AS SELECT id,amount FROM sales;",
        [
          "Deliberately choose the exposed columns",
          "Review permissions separately",
        ],
      ],
      [
        "Query the current view values.",
        "SELECT COUNT(*) AS count FROM report_sales;",
        [
          "Normal views reflect the underlying query semantics",
          "Do not assume a refreshable snapshot",
        ],
      ],
    ],
    [
      "A report window shows selected register fields",
      "The window shows Blue-team sales without exposing every column.",
      [
        [
          "Define what the window displays.",
          "A view stores the selected query definition.",
        ],
        ["Read through that window.", "The query uses underlying table data."],
        [
          "Distinguish a printed snapshot.",
          "A materialized result has different refresh needs.",
        ],
      ],
      "Explain a normal view versus a stored report snapshot.",
    ],
  ),
  unit(
    "normalization",
    "Relationships, normalization & integrity",
    "Intermediate",
    "Normalization separates facts according to their dependencies to reduce inconsistent updates. Foreign keys connect related records, while join rules reconstruct the required report. Denormalization can support specific workloads but needs a deliberate consistency plan. Name keys explicitly and preserve integrity rather than relying on matching display text.",
    [
      "CREATE TABLE customers(id INTEGER PRIMARY KEY,name TEXT); CREATE TABLE orders(id INTEGER PRIMARY KEY,customer_id INTEGER REFERENCES customers(id),amount INTEGER); INSERT INTO customers VALUES(1,'Ari'); INSERT INTO orders VALUES(1,1,3),(2,1,4); SELECT SUM(o.amount) AS total FROM customers c JOIN orders o ON o.customer_id=c.id WHERE c.id=1;",
      "7",
      "3",
      "4",
      "1",
    ],
    [
      ["Dependency", "A relationship between stored facts"],
      ["Foreign key", "A constraint relating a value to a referenced key"],
      ["Normalization", "Organizing facts to reduce update inconsistencies"],
    ],
    [
      "Store each customer once",
      "Link orders through the customer key",
      "Join and summarize the related orders",
    ],
    [
      "Why not repeat the customer's editable name in every order?",
      "It can create inconsistent updates",
      "It always prevents joins",
      "Names must be numbers",
      "The two related orders total seven while the customer fact is stored once.",
    ],
    [
      [
        "Declare an order-to-customer relationship.",
        "CREATE TABLE orders(id INTEGER PRIMARY KEY,customer_id INTEGER NOT NULL REFERENCES customers(id));",
        [
          "Create the referenced table first",
          "Enable/enforce foreign keys according to the database",
        ],
      ],
      [
        "Join on the relationship key.",
        "SELECT c.name,o.id FROM customers c JOIN orders o ON o.customer_id=c.id;",
        [
          "Use stable keys rather than display-name equality",
          "Define the desired row multiplicity",
        ],
      ],
    ],
    [
      "One customer card links to several order cards",
      "Ari has one customer card and two order cards.",
      [
        [
          "Keep the customer fact once.",
          "Normalization avoids repeated editable facts.",
        ],
        [
          "Write the customer ID on each order.",
          "A key establishes the relationship.",
        ],
        [
          "Join the cards for a report.",
          "The query reconstructs the needed view of related data.",
        ],
      ],
      "Explain normalization and relationship integrity with linked customer and order cards.",
    ],
  ),
  unit(
    "project-stock",
    "Project: inventory schema & report",
    "Projects",
    "Design inventory with stable product keys, validated quantities and explicit price units. Enforce applicable constraints, use parameterized application queries and transactional changes for related stock movements. The report is one part of the project; authorization and operational database setup remain separate requirements.",
    [
      "CREATE TABLE stock(id INTEGER PRIMARY KEY,quantity INTEGER CHECK(quantity>=0),price INTEGER CHECK(price>=0)); INSERT INTO stock VALUES(1,3,5); SELECT SUM(quantity*price) AS value FROM stock;",
      "15",
      "8",
      "3",
      "5",
    ],
    [
      ["Stock constraint", "A stored-data rule preventing invalid quantities"],
      ["Report query", "A query computing the intended inventory summary"],
      [
        "Transaction boundary",
        "The grouped changes for one accepted stock operation",
      ],
    ],
    [
      "Define and validate inventory records",
      "Calculate each stock line value",
      "Aggregate the inventory report",
    ],
    [
      "Should a stock change and its audit record be unrelated accidental commits?",
      "No, define the intended transaction boundary",
      "Yes, every write is independent by definition",
      "Only if the report is short",
      "Three units at five yield stock value fifteen; related writes need a defined consistency contract.",
    ],
    [
      [
        "Add a required product name and nonnegative quantity.",
        "CREATE TABLE products(id INTEGER PRIMARY KEY,name TEXT NOT NULL,quantity INTEGER NOT NULL CHECK(quantity>=0));",
        ["Use stable identifiers", "State the constraints"],
      ],
      [
        "Compute an empty-safe stock total.",
        "SELECT COALESCE(SUM(quantity*price),0) AS value FROM stock;",
        ["Define empty input", "Use the intended price units"],
      ],
    ],
    [
      "Track the value of a stock shelf",
      "A shelf holds three units each priced at five.",
      [
        [
          "Check the stored stock rules.",
          "Constraints protect the record shape and permitted values.",
        ],
        [
          "Calculate the shelf value.",
          "Quantity times unit price gives fifteen.",
        ],
        [
          "Report a deliberate empty result too.",
          "COALESCE can define the no-stock total.",
        ],
      ],
      "Describe the inventory schema, report and transaction requirements.",
    ],
  ),
  unit(
    "project-analytics",
    "Project: team analytics pipeline",
    "Projects",
    "Build a report with explicit filters, grouping and deterministic presentation. Verify joins do not unintentionally multiply source rows and document how missing values are handled. Separate stored facts from derived summaries. A useful analytics test checks known totals and empty groups, not only whether the query executes.",
    [
      sales +
        "WITH totals AS (SELECT team,SUM(amount) AS total FROM sales GROUP BY team) SELECT total FROM totals WHERE team='Blue';",
      "16",
      "20",
      "7",
      "9",
    ],
    [
      ["Grain", "What one source or result row represents"],
      ["Grouped total", "A summary calculated for each stated group"],
      [
        "Report contract",
        "The required fields, filters and missing-data behavior",
      ],
    ],
    [
      "Confirm the source row meaning",
      "Compute totals at team grain",
      "Select and verify the requested team's result",
    ],
    [
      "What can an unintended one-to-many join do to sums?",
      "Multiply rows and inflate the totals",
      "Always remove all data",
      "Automatically normalize every table",
      "The Blue team's seven and nine total sixteen; correct report grain prevents accidental double counting.",
    ],
    [
      [
        "Report the total for every team.",
        "SELECT team,SUM(amount) AS total FROM sales GROUP BY team ORDER BY team;",
        ["State one row per team", "Use explicit presentation ordering"],
      ],
      [
        "Check the known fixture overall total.",
        "SELECT SUM(amount) AS total FROM sales;",
        ["Expect twenty", "Add a defined empty-input case"],
      ],
    ],
    [
      "Sum team trays without counting a card twice",
      "The Blue tray contains seven and nine and the Red tray contains four.",
      [
        [
          "State what each card represents.",
          "The report's grain determines valid aggregation.",
        ],
        ["Sum within each tray.", "Grouping creates team-level totals."],
        [
          "Check the known totals.",
          "Fixture checks detect accidental duplicated rows.",
        ],
      ],
      "Explain report grain and aggregation using team trays.",
    ],
  ),
];
