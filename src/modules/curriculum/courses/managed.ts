import { buildCourse, type TopicSeed } from "../course-types";
function managedCourse(java: boolean) {
  const name = java ? "Java" : "JavaScript";
  const print = (value: string) =>
    java ? `System.out.print(${value});` : `console.log(${value});`;
  const program = (body: string, members = "", outer = "") =>
    java
      ? `${outer}${outer ? "\n" : ""}public class Main {\n${members}${members ? "\n" : ""}  public static void main(String[] args) {\n${body}\n  }\n}`
      : `${members}${members ? "\n" : ""}${body}`;
  const topics: TopicSeed[] = [
    {
      slug: "introduction",
      title: `Introduction to ${name}`,
      explanation: java
        ? "Java source is compiled to bytecode that runs on a Java Virtual Machine. This program starts in main. System.out.print displays a value. Its class name Main matches the source file Main.java."
        : "JavaScript executes instructions in an environment such as a browser or Node.js. console.log displays a value for inspection. Expressions compute values, and statements perform actions in program order.",
      code: program(`    ${print("2 + 3")}`),
      output: "5",
      wrongOutputs: ["23", "2 + 3", "0"],
      terms: [
        ["Statement", "An instruction that performs an action"],
        ["Expression", "A combination that evaluates to a value"],
        ["Output", "A result made visible for inspection"],
      ],
      steps: [
        "Write the addition expression",
        "Evaluate it in the running program",
        "Display the resulting value",
      ],
      check: [
        "Does displaying 2 + 3 show the expression text?",
        "No, it shows the computed number 5",
        "Yes, always 2 + 3",
        "It combines digits into 23",
        "Numeric 2 + 3 evaluates to 5, then the output operation displays that value.",
      ],
      tasks: [
        [
          "Display the result of 6 + 4.",
          program(`    ${print("6 + 4")}`),
          ["Use numeric addition", "The result is 10"],
        ],
        [
          "Display the text Hello, LUMO!.",
          program(`    ${print('"Hello, LUMO!"')}`),
          ["Quote the text", "Use the output operation"],
        ],
      ],
      story: [
        "A calculator shows the result of an instruction",
        "A helper receives the instruction add two coins to three coins, then show the total.",
        [
          [
            "Describe what to add.",
            "An expression identifies values and an operation.",
          ],
          [
            "Calculate five coins.",
            "Evaluating the expression produces a numeric value.",
          ],
          [
            "Show the total.",
            "Output makes the result visible instead of showing the instruction's wording.",
          ],
        ],
        "Use the helper to explain an expression, a statement and output.",
      ],
    },
    {
      slug: "variables",
      title: "Variables & values",
      explanation: java
        ? "Java variables have declared types: int holds whole numbers, double holds floating-point numbers, boolean holds true/false and String represents text. Assignment updates a variable of a compatible type."
        : "let declares a variable that can be reassigned. const prevents reassignment of the binding, but does not make an object deeply immutable. JavaScript values have types such as number, string and boolean; + adds numbers but can concatenate text.",
      code: program(
        `    ${java ? "int" : "let"} score = 10;\n    score = score + 5;\n    ${print("score")}`,
      ),
      output: "15",
      wrongOutputs: ["10", "5", "105"],
      terms: [
        ["Variable", "A name used to hold or refer to a value"],
        ["Assignment", "Updates the value associated with a name"],
        ["Value type", "Describes the kind of data being used"],
      ],
      steps: [
        "Initialize score with the number 10",
        "Compute the old score plus 5",
        "Assign and display the new value",
      ],
      check: [
        java
          ? "Which type represents true or false?"
          : "Which declaration allows score to be reassigned?",
        java ? "boolean" : "let",
        java ? "int" : "const",
        java ? "String" : "A quoted name",
        "The example uses numeric 10 and 5, so score becomes 15. A type identifies the kind of value; the declaration must allow the intended update.",
      ],
      tasks: [
        [
          "Create a numeric coins variable with value 4, then display it.",
          program(
            `    ${java ? "int" : "let"} coins = 4;\n    ${print("coins")}`,
          ),
          ["Use a number, not quoted text", "Display coins"],
        ],
        [
          "Start points at 7, add 2, then display points.",
          program(
            `    ${java ? "int" : "let"} points = 7;\n    points = points + 2;\n    ${print("points")}`,
          ),
          ["Use a reassignable variable", "The result is 9"],
        ],
      ],
      story: [
        "One score name keeps track of a changing value",
        "A game's Player score starts at 10 and increases by 5.",
        [
          [
            "Name the score and set it to 10.",
            "The name identifies the information; the number is its current value.",
          ],
          [
            "Calculate the next score.",
            "Adding numeric values computes 15 rather than joining text.",
          ],
          [
            "Update the same score name.",
            "Assignment changes the current value to 15 while the name keeps its purpose.",
          ],
        ],
        "Explain a variable and assignment using the unchanged label and changing score.",
      ],
    },
    {
      slug: "conditions",
      title: "Operators & conditions",
      explanation: `Comparisons test relationships and produce true or false. An if/else uses that result to choose a branch. >= includes equality. ${java ? "Use == to compare these numeric values; use equals for String content." : "Prefer === to test equality without type coercion."} Assignment with = is different from an equality comparison.`,
      code: program(
        `    ${java ? "int" : "const"} age = 18;\n    if (age >= 18) { ${print('"Adult"')} }\n    else { ${print('"Minor"')} }`,
      ),
      output: "Adult",
      wrongOutputs: ["Minor", "18", "AdultMinor"],
      terms: [
        ["Comparison", "A test that produces true or false"],
        ["Branch", "A path selected by a condition"],
        ["else", "The alternative when the if condition is false"],
      ],
      steps: [
        "Evaluate the comparison",
        "Choose the matching branch",
        "Run the chosen statements",
      ],
      check: [
        "Does >= 18 include age 18 itself?",
        "Yes, equality is included",
        "No, only older ages",
        "It assigns 18",
        "Age 18 satisfies >= 18, so the true branch displays Adult.",
      ],
      tasks: [
        [
          "Display Pass for score 60 if it is at least 50, otherwise Retry.",
          program(
            `    ${java ? "int" : "const"} score = 60;\n    if (score >= 50) { ${print('"Pass"')} }\n    else { ${print('"Retry"')} }`,
          ),
          ["Compare score with 50", "Display one result"],
        ],
        [
          "Use score 40 with the same rule.",
          program(
            `    ${java ? "int" : "const"} score = 40;\n    if (score >= 50) { ${print('"Pass"')} }\n    else { ${print('"Retry"')} }`,
          ),
          ["Use the else branch", "The result is Retry"],
        ],
      ],
      story: [
        "One ticket check chooses one entrance",
        "A venue admits people aged 18 or older through the adult entrance.",
        [
          [
            "Compare the age with 18.",
            "The comparison produces a decision, not a new age.",
          ],
          [
            "Accept age 18.",
            "Greater-than-or-equal includes the boundary value.",
          ],
          [
            "Use the other entrance for age 16.",
            "An if/else chooses the alternative when the rule fails.",
          ],
        ],
        "Explain the comparison and the two branches using the entrances.",
      ],
    },
    {
      slug: "loops",
      title: "Loops & running totals",
      explanation:
        "A for loop repeats its body while its condition is true. Initialize the counter, test its boundary and update it after each iteration. A running total accumulates contributions; failing to update a counter can prevent termination.",
      code: program(
        `    ${java ? "int" : "let"} total = 0;\n    for (${java ? "int" : "let"} i = 1; i <= 3; i++) { total += i; }\n    ${print("total")}`,
      ),
      output: "6",
      wrongOutputs: ["3", "5", "123"],
      terms: [
        ["Iteration", "One execution of the loop body"],
        ["Loop condition", "A test controlling whether repetition continues"],
        ["Accumulator", "A variable holding a running total"],
      ],
      steps: [
        "Initialize total and counter",
        "Add each counter value while the condition holds",
        "Stop when the updated counter fails the test",
      ],
      check: [
        "Which values are added here?",
        "1, 2 and 3",
        "0, 1 and 2",
        "Only 3",
        "The counter runs from 1 through 3 inclusive, so the total is 1 + 2 + 3 = 6.",
      ],
      tasks: [
        [
          "Sum 1 through 4 using a loop.",
          program(
            `    ${java ? "int" : "let"} total = 0;\n    for (${java ? "int" : "let"} i = 1; i <= 4; i++) { total += i; }\n    ${print("total")}`,
          ),
          ["Include 4", "The result is 10"],
        ],
        [
          "Count five repetitions and display the count.",
          program(
            `    ${java ? "int" : "let"} count = 0;\n    for (${java ? "int" : "let"} i = 0; i < 5; i++) { count++; }\n    ${print("count")}`,
          ),
          ["Use a stopping condition", "The result is 5"],
        ],
      ],
      story: [
        "Add the books on successive shelves",
        "Three shelves contain 1, 2 and 3 books, and you need a total.",
        [
          [
            "Start counting from zero.",
            "The accumulator begins before any shelf is visited.",
          ],
          [
            "Visit and add each shelf.",
            "Every loop iteration contributes to the same total.",
          ],
          [
            "Finish after the third shelf.",
            "The boundary controls stopping, leaving a total of 6.",
          ],
        ],
        "Use the shelf visits to explain repetition and accumulation.",
      ],
    },
    {
      slug: "functions",
      title: java ? "Methods & return values" : "Functions & return values",
      explanation: java
        ? "A method groups behavior inside a class. This static method is called without creating an object. Parameters receive arguments, and return supplies the result described by the return type."
        : "A function groups reusable behavior. Parameters receive the arguments supplied by a call. return sends a value to the caller; logging the value is a separate operation.",
      code: program(
        `    ${print("square(3)")}`,
        java
          ? "  static int square(int value) { return value * value; }"
          : "function square(value) { return value * value; }",
      ),
      output: "9",
      wrongOutputs: ["3", "6", "33"],
      terms: [
        ["Parameter", "A named input received by a method or function"],
        ["Argument", "A value supplied by a call"],
        ["Return value", "The computed result supplied to the caller"],
      ],
      steps: [
        "Call square with argument 3",
        "Multiply the parameter by itself",
        "Return and display the result",
      ],
      check: [
        "What does square(4) return?",
        "16",
        "8",
        "4",
        "Squaring multiplies a value by itself: square(3) is 9 and square(4) is 16.",
      ],
      tasks: [
        [
          "Write a reusable doubleValue operation and display doubleValue(4).",
          program(
            `    ${print("doubleValue(4)")}`,
            java
              ? "  static int doubleValue(int value) { return value * 2; }"
              : "function doubleValue(value) { return value * 2; }",
          ),
          ["Use a parameter", "Return 8"],
        ],
        [
          "Write add with two inputs and display add(2, 5).",
          program(
            `    ${print("add(2, 5)")}`,
            java
              ? "  static int add(int a, int b) { return a + b; }"
              : "function add(a, b) { return a + b; }",
          ),
          ["Accept two inputs", "Return 7"],
        ],
      ],
      story: [
        "A reusable square-area calculator",
        "A helper receives a square's side length and returns its area.",
        [
          [
            "Give the helper a side length of 3.",
            "The call supplies an argument to the named parameter.",
          ],
          [
            "Multiply the side by itself.",
            "The reusable body computes 3 times 3.",
          ],
          [
            "Receive the area 9.",
            "The return value can be displayed, stored or used in another calculation.",
          ],
        ],
        "Explain parameters, arguments and returning using the area calculator.",
      ],
    },
    {
      slug: "arrays",
      title: "Arrays & indexing",
      explanation: java
        ? "A Java array has a fixed length and elements of one type. Its first index is 0 and its last is length - 1. Access outside that range throws an exception."
        : "JavaScript arrays store ordered elements and can grow. Their first index is 0; length gives the element count. push appends an element. Accessing an absent index normally yields undefined, so check the intended bounds.",
      code: program(
        java
          ? "    int[] scores = {7, 9, 4};\n    System.out.print(scores[1]);"
          : "const scores = [7, 9, 4];\nconsole.log(scores[1]);",
      ),
      output: "9",
      wrongOutputs: ["7", "4", "3"],
      terms: [
        ["Array", "An ordered collection of elements"],
        ["Index", "A zero-based position in a collection"],
        ["Length", "The number of elements in the array"],
      ],
      steps: [
        "Create the ordered scores",
        "Choose index 1",
        "Read the second score",
      ],
      check: [
        "What index selects the first element?",
        "0",
        "1",
        "The length",
        "Indexing starts at 0, so index 1 selects the second score, 9.",
      ],
      tasks: [
        [
          "Create an array with 4 and 6 and display the first value.",
          program(
            java
              ? "    int[] values = {4, 6};\n    System.out.print(values[0]);"
              : "const values = [4, 6];\nconsole.log(values[0]);",
          ),
          ["Use index 0", "The result is 4"],
        ],
        [
          "Display the length of an array containing 2, 5 and 8.",
          program(
            java
              ? "    int[] values = {2, 5, 8};\n    System.out.print(values.length);"
              : "const values = [2, 5, 8];\nconsole.log(values.length);",
          ),
          ["Use length", "The count is 3"],
        ],
      ],
      story: [
        "A row of score cards starts at position zero",
        "Three cards in a row show 7, 9 and 4. Position labels are 0, 1 and 2.",
        [
          [
            "Keep the cards in order.",
            "An array preserves positions for its elements.",
          ],
          [
            "Choose position 1.",
            "Zero-based indexing makes that the second card, showing 9.",
          ],
          [
            "Count all three cards.",
            "Length is 3; it is not a valid final index for these three entries.",
          ],
        ],
        "Explain the difference between an index and length using the cards.",
      ],
    },
    {
      slug: "objects",
      title: java ? "Classes & objects" : "Objects & properties",
      explanation: java
        ? "A class defines fields and behavior. Creating an instance produces an object with its own non-static fields. Updating one object's field does not update the separate field of another object."
        : "An object groups properties under names. Dot notation accesses a known property. A const binding can still refer to an object whose properties change; const prevents rebinding the variable, not mutation of the object.",
      code: java
        ? program(
            "    Player player = new Player();\n    player.points = 15;\n    System.out.print(player.points);",
            "",
            "class Player { int points = 10; }",
          )
        : "const player = { points: 10 };\nplayer.points = 15;\nconsole.log(player.points);",
      output: "15",
      wrongOutputs: ["10", "Player", "0"],
      terms: [
        ["Object", "A value grouping related state or behavior"],
        [
          java ? "Field" : "Property",
          "A named value associated with an object",
        ],
        ["Dot notation", "Accesses a named member of an object"],
      ],
      steps: [
        "Create the player object with its starting score",
        "Update the player's points member",
        "Read the updated member",
      ],
      check: [
        java
          ? "Does changing one Player's points change every Player?"
          : "Does const make every property of this object unchangeable?",
        "No",
        "Yes",
        "Only if the points are 10",
        "The example updates the object's points member to 15. Objects have state; their member behavior is distinct from the variable's binding.",
      ],
      tasks: [
        [
          "Create a player with points 4 and display that member.",
          java
            ? program(
                "    Player player = new Player();\n    System.out.print(player.points);",
                "",
                "class Player { int points = 4; }",
              )
            : "const player = { points: 4 };\nconsole.log(player.points);",
          ["Group the player state", "Read its named member"],
        ],
        [
          "Update a player's points from 4 to 9 and display it.",
          java
            ? program(
                "    Player player = new Player();\n    player.points = 9;\n    System.out.print(player.points);",
                "",
                "class Player { int points = 4; }",
              )
            : "const player = { points: 4 };\nplayer.points = 9;\nconsole.log(player.points);",
          ["Update the object's member", "The result is 9"],
        ],
      ],
      story: [
        "A player card groups one person's details",
        "A player card holds a points field starting at 10. You update that field after a successful round.",
        [
          [
            "Create a card for this player.",
            "An object groups related information for one player.",
          ],
          [
            "Change its points field to 15.",
            "A named member stores this piece of state.",
          ],
          [
            "Read this card's points again.",
            "Accessing the member returns the updated value.",
          ],
        ],
        "Use the player card to explain an object and its named members.",
      ],
    },
    java
      ? {
          slug: "exceptions",
          title: "Exceptions & recovery",
          explanation:
            "An exception signals that an operation could not finish normally. A try block contains the operation; a matching catch handles a failure. Integer.parseInt requires valid integer text. Catch a suitable exception instead of assuming every input can be parsed.",
          code: program(
            '    try { System.out.print(Integer.parseInt("bad")); }\n    catch (NumberFormatException error) { System.out.print("Retry"); }',
          ),
          output: "Retry",
          wrongOutputs: ["bad", "0", "15"],
          terms: [
            ["Exception", "A signal that normal execution could not continue"],
            ["try", "Wraps an operation that may fail"],
            ["catch", "Handles a matching exception"],
          ],
          steps: [
            "Try to parse the supplied text",
            "Detect an invalid number representation",
            "Run the matching recovery handler",
          ],
          check: [
            "Why does parsing bad fail?",
            "It is not valid integer text",
            "All strings fail parsing",
            "catch makes numbers invalid",
            "bad has no integer representation, so NumberFormatException is caught and Retry is displayed.",
          ],
          tasks: [
            [
              "Parse the text 12 and display its number.",
              program('    System.out.print(Integer.parseInt("12"));'),
              ["Supply valid integer text", "The result is 12"],
            ],
            [
              "Try parsing oops; catch NumberFormatException and display Invalid.",
              program(
                '    try { System.out.print(Integer.parseInt("oops")); }\n    catch (NumberFormatException error) { System.out.print("Invalid"); }',
              ),
              ["Catch the matching type", "Provide recovery feedback"],
            ],
          ],
          story: [
            "A ticket clerk checks a written quantity",
            "A clerk expects the number of tickets, but someone writes bad instead of a number.",
            [
              [
                "Try to interpret the quantity.",
                "Parsing may fail when input does not represent the required number.",
              ],
              [
                "Recognize that it is invalid.",
                "An exception interrupts the normal operation.",
              ],
              [
                "Ask for another entry.",
                "A matching handler provides recovery rather than an invented numeric value.",
              ],
            ],
            "Explain exceptions and recovery using the invalid ticket quantity.",
          ],
        }
      : {
          slug: "async",
          title: "Promises & async/await",
          explanation:
            "A Promise represents an eventual result. An async function returns a Promise; await pauses that function until a promise settles without blocking the entire JavaScript environment. Rejected promises need error handling, often try/catch around await.",
          code: 'async function demo() {\n  const message = await Promise.resolve("Ready");\n  console.log(message);\n}\ndemo();',
          output: "Ready",
          wrongOutputs: ["Promise", "undefined", "Nothing"],
          terms: [
            ["Promise", "Represents an eventual fulfillment or rejection"],
            ["async", "Declares a function that returns a Promise"],
            ["await", "Waits for a result within an async flow"],
          ],
          steps: [
            "Create the promised result",
            "Await its fulfillment in the async function",
            "Use the fulfilled value",
          ],
          check: [
            "Does await block the entire JavaScript environment?",
            "No, it pauses this async flow",
            "Yes, all work must stop",
            "It turns all code into text",
            "The promise fulfills with Ready. Await supplies that value inside this async function while other work can continue.",
          ],
          tasks: [
            [
              "Await a promise for 4 and display the value inside an async function.",
              "async function demo() {\n  const value = await Promise.resolve(4);\n  console.log(value);\n}\ndemo();",
              ["Use an async function", "Await before using the result"],
            ],
            [
              "Catch a rejected promise and display Retry.",
              'async function demo() {\n  try { await Promise.reject(new Error("Unavailable")); }\n  catch (error) { console.log("Retry"); }\n}\ndemo();',
              ["Handle rejection", "Display Retry from catch"],
            ],
          ],
          story: [
            "Collect an order when the kitchen finishes",
            "You receive a promise that a kitchen order will become Ready. Other customers can be served while it is prepared.",
            [
              [
                "Receive the order promise.",
                "The result represents work that may finish later.",
              ],
              [
                "Wait in your own order flow.",
                "await pauses this async function without stopping every other task.",
              ],
              [
                "Use Ready when it arrives.",
                "Fulfillment provides the value; failure would need a recovery path.",
              ],
            ],
            "Explain a Promise and await using this order's progress.",
          ],
        },
  ];
  return buildCourse(
    {
      slug: java ? "java" : "javascript",
      title: name,
      kind: "Programming language",
      tone: java ? "orange" : "pink",
      description: java
        ? "Practice typed values, methods, arrays, objects and exceptions."
        : "Understand the language used in browsers and JavaScript runtimes.",
      recommendedBefore: "No programming experience needed.",
      sources: [
        {
          title: java ? "Learn Java" : "JavaScript Guide",
          href: java
            ? "https://dev.java/learn/"
            : "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
        },
      ],
    },
    topics,
  );
}
export const javaCourse = managedCourse(true);
export const javascriptCourse = managedCourse(false);
