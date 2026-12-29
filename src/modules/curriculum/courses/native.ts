import { buildCourse, type TopicSeed } from "../course-types";
function nativeCourse(cpp: boolean) {
  const name = cpp ? "C++" : "C";
  const print = (value: string) =>
    cpp ? `std::cout << ${value};` : `printf("%d", ${value});`;
  const text = (value: string) =>
    cpp ? `std::cout << "${value}";` : `printf("${value}");`;
  const program = (body: string, declarations = "") =>
    `${cpp ? "#include <iostream>\n#include <vector>" : "#include <stdio.h>"}\n${declarations}${declarations ? "\n" : ""}int main(void) {\n${body}\n  return 0;\n}`;
  const topics: TopicSeed[] = [
    {
      slug: "introduction",
      title: `Introduction to ${name}`,
      explanation: `${name} source code is compiled before the resulting program runs. The main function is the starting point for these examples. Statements such as an output operation end with a semicolon; returning 0 from main signals successful completion.`,
      code: program(`  ${print("2 + 3")}`),
      output: "5",
      wrongOutputs: ["2 + 3", "23", "0"],
      terms: [
        ["Compiler", "Translates source code into a runnable program"],
        ["main", "The starting function in this example"],
        ["Statement", "One instruction ending with a semicolon here"],
      ],
      steps: [
        "Write the source instructions",
        "Compile the source into a program",
        "Run the compiled program",
      ],
      check: [
        "What happens before this program runs?",
        "The source is compiled",
        "main is removed",
        "All semicolons become output",
        "The program evaluates 2 + 3 and displays 5; compiling translates the source before running it.",
      ],
      tasks: [
        [
          "Write a complete program that displays 8.",
          program(`  ${print("8")}`),
          ["Use main", "Display the number 8"],
        ],
        [
          "Display the result of 4 + 6.",
          program(`  ${print("4 + 6")}`),
          ["Use numeric addition", "The result is 10"],
        ],
      ],
      story: [
        "Turn a recipe into instructions a machine can follow",
        "A café gives a recipe to a machine. A translator first converts the written recipe into instructions the machine understands.",
        [
          [
            "Write the recipe.",
            "Source code expresses the instructions in a readable form.",
          ],
          [
            "Translate the recipe.",
            "Compilation prepares a runnable program; writing alone does not run it.",
          ],
          [
            "Start the machine.",
            "Running starts at main and follows the statements.",
          ],
        ],
        "Use the recipe, translation and machine to explain how source code becomes a running program.",
      ],
    },
    {
      slug: "variables",
      title: "Variables & data types",
      explanation: `A ${name} variable has a declared type and a name. int stores whole-number values. Initialization supplies the first value; assignment can replace it later. The variable must be initialized before its value is read.`,
      code: program(
        `  int score = 10;\n  score = score + 5;\n  ${print("score")}`,
      ),
      output: "15",
      wrongOutputs: ["10", "5", "105"],
      terms: [
        ["Declaration", "Introduces a variable name and type"],
        ["int", "A type for whole-number values"],
        ["Assignment", "Stores a new value in a variable"],
      ],
      steps: [
        "Declare and initialize score to 10",
        "Add 5 to the current value",
        "Assign and display the new score",
      ],
      check: [
        "Why initialize a local score before reading it?",
        "It needs a defined starting value",
        "It turns every number into text",
        "It prints the score automatically",
        "Starting at 10 and adding 5 gives 15. Initialization supplies the starting value before it is read.",
      ],
      tasks: [
        [
          "Create an int named coins with value 4 and display it.",
          program(`  int coins = 4;\n  ${print("coins")}`),
          ["Declare an int", "Initialize before reading"],
        ],
        [
          "Start points at 7, add 3, then display points.",
          program(
            `  int points = 7;\n  points = points + 3;\n  ${print("points")}`,
          ),
          ["Update the same variable", "The result is 10"],
        ],
      ],
      story: [
        "A score label with a whole-number counter",
        "A game has a counter labelled Player score. It begins at 10 and earns 5 more points.",
        [
          [
            "Give the counter a name and whole-number type.",
            "The declaration says what information is stored and which kind of value it accepts.",
          ],
          [
            "Set its first value to 10.",
            "Initialization supplies a known starting score.",
          ],
          [
            "Replace 10 with 15 after earning points.",
            "Assignment changes the value while the name still identifies the score.",
          ],
        ],
        "Explain declaration, type and assignment using this one score counter.",
      ],
    },
    {
      slug: "operators",
      title: "Operators & expressions",
      explanation:
        "Operators combine values into expressions. With integer operands, 7 / 2 gives 3 because the fractional part is discarded. The remainder operator % gives the leftover portion; comparisons such as > test relationships rather than changing a value.",
      code: program(`  ${print("7 / 2")}`),
      output: "3",
      wrongOutputs: ["3.5", "1", "7"],
      terms: [
        ["Expression", "A combination that evaluates to a value"],
        ["Integer division", "Division that discards the fractional part"],
        ["Remainder", "The leftover part after division"],
      ],
      steps: [
        "Identify the operand types",
        "Apply the operator to the operands",
        "Use the resulting value",
      ],
      check: [
        "What is 7 % 2?",
        "1",
        "3",
        "3.5",
        "Seven divided into pairs gives three complete pairs and one leftover: / gives 3 here, while % gives 1.",
      ],
      tasks: [
        [
          "Display the number of complete groups of 3 in 10 items.",
          program(`  ${print("10 / 3")}`),
          ["Use integer operands", "The result is 3"],
        ],
        [
          "Display the leftover items when 10 are divided into groups of 3.",
          program(`  ${print("10 % 3")}`),
          ["Use %", "The result is 1"],
        ],
      ],
      story: [
        "Pack seven apples into pairs",
        "A shop has seven apples and boxes that each hold two.",
        [
          [
            "Count complete boxes.",
            "Three complete boxes use six apples; integer division gives the complete-group count.",
          ],
          [
            "Look at the remaining apple.",
            "One apple remains; remainder measures what was not packed into a complete group.",
          ],
          [
            "Use the count to plan the delivery.",
            "The expression produces a value that can be stored or displayed.",
          ],
        ],
        "Explain integer division and remainder using the boxes and leftover apple.",
      ],
    },
    {
      slug: "conditionals",
      title: "Conditions & branches",
      explanation:
        "An if statement evaluates a condition. If it is true, its branch runs; otherwise the else branch runs. A comparison such as age >= 18 checks a value. Braces group the statements inside a branch.",
      code: program(
        `  int age = 18;\n  if (age >= 18) { ${text("Adult")} }\n  else { ${text("Minor")} }`,
      ),
      output: "Adult",
      wrongOutputs: ["Minor", "AdultMinor", "18"],
      terms: [
        ["Condition", "A test that decides which branch runs"],
        ["if branch", "The statements used when the condition is true"],
        ["else branch", "The alternative used when the condition is false"],
      ],
      steps: [
        "Evaluate age >= 18",
        "Choose the true or false branch",
        "Run only the selected branch",
      ],
      check: [
        "What branch is used if age is 16?",
        "The else branch",
        "Both branches",
        "The true branch",
        "At 18 the condition is true, so Adult appears. At 16 it is false and the else branch runs.",
      ],
      tasks: [
        [
          "Display Pass if score is at least 50, otherwise Retry; use score 60.",
          program(
            `  int score = 60;\n  if (score >= 50) { ${text("Pass")} }\n  else { ${text("Retry")} }`,
          ),
          ["Compare with 50", "Only Pass is displayed"],
        ],
        [
          "Use score 40 with the same pass rule.",
          program(
            `  int score = 40;\n  if (score >= 50) { ${text("Pass")} }\n  else { ${text("Retry")} }`,
          ),
          ["Keep the same rule", "Retry is displayed"],
        ],
      ],
      story: [
        "Choose a queue using an age rule",
        "An event sends visitors aged 18 or older to one queue and younger visitors to another.",
        [
          [
            "Check the visitor’s age.",
            "A condition asks whether the age meets the rule.",
          ],
          [
            "Send an 18-year-old to the adult queue.",
            "The true branch is chosen when the comparison succeeds.",
          ],
          [
            "Send a 16-year-old to the other queue.",
            "The false branch provides the alternative; the visitor does not join both queues.",
          ],
        ],
        "Use the queues to explain why an if/else chooses one action.",
      ],
    },
    {
      slug: "loops",
      title: "Loops & repetition",
      explanation:
        "A for loop has initialization, a condition and an update. The body repeats while the condition is true. Updating the counter makes progress toward stopping. An accumulator can collect the values produced by each iteration.",
      code: program(
        `  int total = 0;\n  for (int i = 1; i <= 3; i++) { total += i; }\n  ${print("total")}`,
      ),
      output: "6",
      wrongOutputs: ["3", "5", "123"],
      terms: [
        ["Iteration", "One execution of the loop body"],
        ["Counter", "A changing value that controls repetition"],
        ["Accumulator", "A value that collects a running total"],
      ],
      steps: [
        "Initialize the counter and total",
        "Add the counter while the condition holds",
        "Update the counter and test again",
      ],
      check: [
        "Why does this loop stop after i reaches 3?",
        "The next counter value fails i <= 3",
        "The total becomes text",
        "Every loop runs exactly three times",
        "The body adds 1, 2 and 3 for 6. After the update to 4, the condition is false.",
      ],
      tasks: [
        [
          "Sum the integers 1 through 4 and display the total.",
          program(
            `  int total = 0;\n  for (int i = 1; i <= 4; i++) { total += i; }\n  ${print("total")}`,
          ),
          ["Initialize total to 0", "The result is 10"],
        ],
        [
          "Count three deliveries using a loop.",
          program(
            `  int count = 0;\n  for (int i = 0; i < 3; i++) { count++; }\n  ${print("count")}`,
          ),
          ["Update each iteration", "The result is 3"],
        ],
      ],
      story: [
        "Count items on three shelves",
        "Three shelves hold 1, 2 and 3 books. You want a running total without writing a separate counting instruction for each shelf.",
        [
          [
            "Start the total at zero.",
            "An accumulator needs a known starting point.",
          ],
          [
            "Add each shelf’s books in turn.",
            "Each visit is an iteration; the counter identifies the current shelf.",
          ],
          [
            "Stop after the third shelf.",
            "The loop condition prevents extra visits; the final total is 6.",
          ],
        ],
        "Explain a loop, counter and accumulator using the shelf visits.",
      ],
    },
    {
      slug: "functions",
      title: "Functions & return values",
      explanation:
        "A function groups a reusable operation. Parameters receive inputs from the caller. return sends a result back; displaying the result is a separate operation. An int return type describes a whole-number result.",
      code: program(
        `  ${print("add(2, 3)")}`,
        "int add(int a, int b) { return a + b; }",
      ),
      output: "5",
      wrongOutputs: ["2", "3", "23"],
      terms: [
        ["Parameter", "A named input received by a function"],
        ["Call", "An instruction to run a function with inputs"],
        ["Return value", "The result sent back to the caller"],
      ],
      steps: [
        "Pass inputs to the function",
        "Compute the result inside the function",
        "Return and use the result",
      ],
      check: [
        "Does returning a value automatically display it?",
        "No, output is a separate operation",
        "Yes, every return prints",
        "Only when the input is 2",
        "add returns 2 + 3, which is 5; the output statement then displays that returned result.",
      ],
      tasks: [
        [
          "Write doubleValue taking an int and returning twice it; display doubleValue(4).",
          program(
            `  ${print("doubleValue(4)")}`,
            "int doubleValue(int value) { return value * 2; }",
          ),
          ["Return a value", "The result is 8"],
        ],
        [
          "Write square taking an int and returning its square; display square(3).",
          program(
            `  ${print("square(3)")}`,
            "int square(int value) { return value * value; }",
          ),
          ["Multiply the input by itself", "The result is 9"],
        ],
      ],
      story: [
        "Ask a reusable price calculator",
        "A cashier repeatedly asks a calculator to add two prices instead of rewriting the addition procedure.",
        [
          [
            "Give it two prices.",
            "Parameters receive the inputs for this call.",
          ],
          [
            "It adds those inputs.",
            "The function body contains the reusable operation.",
          ],
          [
            "Receive the total and show it.",
            "Returning supplies the result; showing it is a separate action by the caller.",
          ],
        ],
        "Use the cashier and calculator to explain inputs, calls and returned results.",
      ],
    },
    cpp
      ? {
          slug: "vectors",
          title: "Vectors & collections",
          explanation:
            "std::vector stores a sequence of elements with one element type. push_back appends an element; size reports the count. Indexing starts at zero, and an index must stay within the sequence bounds.",
          code: program(
            "  std::vector<int> scores{7};\n  scores.push_back(9);\n  std::cout << scores.size();",
          ),
          output: "2",
          wrongOutputs: ["7", "9", "16"],
          terms: [
            ["Vector", "A resizable sequence of same-type elements"],
            ["Index", "A zero-based position within a sequence"],
            ["push_back", "Appends an element at the end"],
          ],
          steps: [
            "Create a vector with its initial elements",
            "Append the new element",
            "Read the updated element count",
          ],
          check: [
            "Where is the first element?",
            "Index 0",
            "Index 1",
            "At the size index",
            "The vector begins with one element and appends another, so size is 2. The first element is at index 0.",
          ],
          tasks: [
            [
              "Create a vector containing 4 and 6; display the first element.",
              program(
                "  std::vector<int> values{4, 6};\n  std::cout << values[0];",
              ),
              ["Use index 0", "The result is 4"],
            ],
            [
              "Start an empty vector, append 5, and display its size.",
              program(
                "  std::vector<int> values;\n  values.push_back(5);\n  std::cout << values.size();",
              ),
              ["Append one element", "The size is 1"],
            ],
          ],
          story: [
            "Add a score to a growing scoreboard",
            "A scoreboard initially has one score, 7. A second player adds 9.",
            [
              [
                "Keep the scores in order.",
                "A vector represents an ordered collection of same-type scores.",
              ],
              [
                "Append the second score.",
                "push_back grows the sequence at the end.",
              ],
              [
                "Count the entries.",
                "size is now 2; it counts entries, not the sum of their scores.",
              ],
            ],
            "Explain a vector’s size and an element’s index using this scoreboard.",
          ],
        }
      : {
          slug: "arrays",
          title: "Arrays & indexing",
          explanation:
            "A C array groups a fixed number of elements of one type. Indexing begins at zero. For a three-element array, valid indices are 0, 1 and 2. Access outside the bounds is invalid; C does not automatically check each access.",
          code: program(
            `  int scores[3] = {7, 9, 4};\n  ${print("scores[0]")}`,
          ),
          output: "7",
          wrongOutputs: ["9", "4", "3"],
          terms: [
            ["Array", "A fixed-size sequence of same-type elements"],
            ["Index", "A zero-based position in an array"],
            ["Bounds", "The range of valid indices"],
          ],
          steps: [
            "Create and initialize the array",
            "Choose a valid zero-based index",
            "Read the element at that position",
          ],
          check: [
            "Which index is invalid for scores[3]?",
            "3",
            "0",
            "2",
            "Index 0 selects 7; a three-element array ends at index 2, so index 3 is outside its bounds.",
          ],
          tasks: [
            [
              "Store 4 and 6 in an array, then display the second element.",
              program(`  int values[2] = {4, 6};\n  ${print("values[1]")}`),
              ["Use index 1", "The result is 6"],
            ],
            [
              "Add the two elements of that array and display the result.",
              program(
                `  int values[2] = {4, 6};\n  ${print("values[0] + values[1]")}`,
              ),
              ["Use valid indices", "The result is 10"],
            ],
          ],
          story: [
            "Number three seats from zero",
            "Three numbered seats hold scores 7, 9 and 4. The seat labels are 0, 1 and 2.",
            [
              [
                "Keep one score in each seat.",
                "An array holds elements in a fixed sequence.",
              ],
              [
                "Read seat 0.",
                "Index zero selects the first element, which is 7.",
              ],
              [
                "Reject a request for seat 3.",
                "There are only three seats; their indices stop at 2.",
              ],
            ],
            "Explain why three elements do not make index 3 valid.",
          ],
        },
    cpp
      ? {
          slug: "classes",
          title: "Classes & objects",
          explanation:
            "A class defines a type containing members. An object is an instance with its own state. Members declared public can be accessed from outside the class. Default member initialization supplies the starting value for each new object here.",
          code: program(
            "  Player player;\n  std::cout << player.points;",
            "class Player { public: int points = 10; };",
          ),
          output: "10",
          wrongOutputs: ["0", "Player", "20"],
          terms: [
            ["Class", "A definition of a type with members"],
            ["Object", "An instance of a class with its own state"],
            ["Member", "A value or function belonging to a class"],
          ],
          steps: [
            "Define the class and its members",
            "Create an object from the class",
            "Access the object's public member",
          ],
          check: [
            "Do two Player objects have one shared points field here?",
            "No, each object has its own points",
            "Yes, all members are automatically shared",
            "A class cannot have two objects",
            "A new Player starts with points 10. The non-static member belongs separately to each object.",
          ],
          tasks: [
            [
              "Create a Counter class with public value initialized to 0; display it.",
              program(
                "  Counter counter;\n  std::cout << counter.value;",
                "class Counter { public: int value = 0; };",
              ),
              ["Define a public member", "Create an instance"],
            ],
            [
              "Create two Players, change only the first to 15, and display the second.",
              program(
                "  Player first;\n  Player second;\n  first.points = 15;\n  std::cout << second.points;",
                "class Player { public: int points = 10; };",
              ),
              ["Create separate objects", "The second remains 10"],
            ],
          ],
          story: [
            "One player-card design, two separate cards",
            "A game uses one card design for players. Each new card starts with 10 points.",
            [
              [
                "Design the card fields.",
                "A class defines what each player object contains.",
              ],
              [
                "Create two player cards.",
                "Each object gets its own non-static points member.",
              ],
              [
                "Change the first card to 15.",
                "The second card remains at 10 because its state is separate.",
              ],
            ],
            "Use the design and separate cards to explain class versus object.",
          ],
        }
      : {
          slug: "pointers",
          title: "Pointers & addresses",
          explanation:
            "A pointer holds an address. The & operator gets a variable's address; * accesses the value at a valid pointed-to address. A pointer must point to a live, suitable object before dereferencing it. The example points to score, so assigning through *p changes score.",
          code: program(
            `  int score = 10;\n  int *p = &score;\n  *p = 15;\n  ${print("score")}`,
          ),
          output: "15",
          wrongOutputs: ["10", "0", "Address only"],
          terms: [
            ["Pointer", "A value that holds an address"],
            ["Address-of (&)", "Gets the address of an object"],
            [
              "Dereference (*)",
              "Accesses the object at a valid pointed-to address",
            ],
          ],
          steps: [
            "Initialize the original value",
            "Store its address in a pointer",
            "Update the value through the pointer",
          ],
          check: [
            "What does &score supply?",
            "The address of score",
            "A copy of the word score",
            "The number 15 always",
            "p holds score's address, so writing 15 through *p updates score itself.",
          ],
          tasks: [
            [
              "Point to an int value 4 and display it through the pointer.",
              program(`  int value = 4;\n  int *p = &value;\n  ${print("*p")}`),
              ["Point to a live int", "Dereference to read 4"],
            ],
            [
              "Start value at 4 and use a pointer to change it to 9; display value.",
              program(
                `  int value = 4;\n  int *p = &value;\n  *p = 9;\n  ${print("value")}`,
              ),
              ["Use the address of value", "The original value changes to 9"],
            ],
          ],
          story: [
            "A locker key points to the actual locker",
            "A locker contains a score card showing 10. A key tells you which locker to open.",
            [
              [
                "Keep the card in its locker.",
                "The original variable has a value at an address.",
              ],
              [
                "Keep a key identifying that locker.",
                "A pointer identifies a location rather than copying the card's value.",
              ],
              [
                "Open that locker and change the card to 15.",
                "Dereferencing a valid pointer accesses the original object, so it is updated.",
              ],
            ],
            "Explain a pointer and dereferencing using the key and the original locker card.",
          ],
        },
  ];
  return buildCourse(
    {
      slug: cpp ? "cpp" : "c",
      title: name,
      kind: "Programming language",
      tone: cpp ? "violet" : "blue",
      description: cpp
        ? "Learn typed programs, reusable functions, collections and objects."
        : "Understand compiled programs, arrays and memory addresses.",
      recommendedBefore:
        "No programming experience needed; work through the foundations in order.",
      sources: [
        {
          title: cpp ? "C++ language overview" : "GNU C language manual",
          href: cpp
            ? "https://isocpp.org/get-started"
            : "https://www.gnu.org/software/c-intro-and-ref/manual/html_node/",
        },
      ],
    },
    topics,
  );
}
export const cCourse = nativeCourse(false);
export const cppCourse = nativeCourse(true);
