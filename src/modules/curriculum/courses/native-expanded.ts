import { unit } from "./extended";
import type { TopicSeed } from "../course-types";
export function nativeAdditions(cpp: boolean): TopicSeed[] {
  const P = (body: string, declarations = "", headers = "") =>
    `${cpp ? "#include <iostream>" : "#include <stdio.h>"}\n${headers}\n${declarations}\nint main(void) {\n${body}\n  return 0;\n}`;
  const O = (value: string) =>
    cpp ? `std::cout << ${value};` : `printf("%d", ${value});`;
  const I = "Intermediate",
    A = "Advanced";
  const topics: TopicSeed[] = [
    unit(
      "strings",
      "Strings & character data",
      I,
      cpp
        ? "std::string owns a sequence of characters and tracks its length. Indexing starts at zero. Concatenation creates combined text. Validate an index before reading it; size() is the number of characters here, not a universal count of visible Unicode symbols."
        : "A C string is a character sequence ending in a null character. strlen counts characters before that terminator, not the storage capacity. Keep space for the terminator and avoid copying more bytes than the destination can hold. An unterminated array must not be passed to string functions.",
      [
        P(
          cpp
            ? '  std::string name = "LUMO";\n  std::cout << name.size();'
            : '  char name[] = "LUMO";\n  printf("%zu", strlen(name));',
          "",
          cpp ? "#include <string>" : "#include <string.h>",
        ),
        "4",
        "5",
        "0",
        "LUMO",
      ],
      [
        ["Length", "The number of characters in this example"],
        ["Index", "A zero-based character position"],
        ["Capacity", "Storage space, which can exceed text length"],
      ],
      [
        "Store the text",
        "Measure its character length",
        "Display the measured length",
      ],
      [
        "Does length include spare storage?",
        "No, length measures the text",
        "Yes, always",
        "Only for empty strings",
        "LUMO has four characters; available storage and text length are different quantities.",
      ],
      [
        [
          "Store Hello and display its length.",
          P(
            cpp
              ? '  std::string s = "Hello"; std::cout << s.size();'
              : '  char s[] = "Hello"; printf("%zu", strlen(s));',
            "",
            cpp ? "#include <string>" : "#include <string.h>",
          ),
          ["Measure the text", "Expect 5"],
        ],
        [
          "Display the first character of LUMO.",
          P(
            cpp
              ? '  std::string s = "LUMO"; std::cout << s[0];'
              : '  char s[] = "LUMO"; printf("%c", s[0]);',
            "",
            cpp ? "#include <string>" : "",
          ),
          ["Use position zero", "Expect L"],
        ],
      ],
      [
        "A name tag has text and a backing card",
        "LUMO is written on a larger name-tag card.",
        [
          [
            "Read the four letters.",
            "Text length describes the stored characters.",
          ],
          ["Point to the first letter.", "Index zero identifies L."],
          [
            "Keep room on the backing card.",
            "Storage capacity and text length are separate; C also needs a terminator.",
          ],
        ],
        "Explain why text length and available storage can be different using the name tag.",
      ],
    ),
    unit(
      "console-io",
      "Console input & formatted output",
      I,
      cpp
        ? "Streams read and write values. Extraction with cin can fail, so check its state before using the value. Output formatting changes presentation rather than the stored number. A program that reads input needs an explicit input assumption."
        : "scanf converts input according to a format and returns the number of successfully assigned values. Check that result before reading the destination. printf formats output; its format must match the supplied value type. Field widths and bounded input matter for character buffers.",
      [
        P(
          cpp
            ? "  int value; if (!(std::cin >> value)) return 1;\n  std::cout << value * 2;"
            : '  int value; if (scanf("%d", &value) != 1) return 1;\n  printf("%d", value * 2);',
        ),
        "10",
        "5",
        "25",
        "0",
      ],
      [
        ["Input", "A value supplied to the running program"],
        ["Conversion check", "Verification that reading a value succeeded"],
        ["Output", "A value presented to the user"],
      ],
      [
        "Read the supplied number",
        "Verify the read succeeded",
        "Display twice that number",
      ],
      [
        "Why check a read operation?",
        "The supplied text may not be a valid number",
        "It sorts the input",
        "It prevents all bugs",
        "With input 5 the program displays 10; invalid input takes the failure branch before the value is used.",
      ],
      [
        [
          "Read a whole number and display that number plus 1.",
          P(
            cpp
              ? "  int n; if (!(std::cin >> n)) return 1; std::cout << n + 1;"
              : '  int n; if (scanf("%d", &n) != 1) return 1; printf("%d", n + 1);',
          ),
          ["Check input conversion", "Do not use n after failure"],
        ],
        [
          "Display a labelled total of 12.",
          P(
            cpp
              ? '  std::cout << "Total: " << 12;'
              : '  printf("Total: %d", 12);',
          ),
          ["Keep the label and number clear", "Use a matching output type"],
        ],
      ],
      [
        "Read a valid order quantity",
        "A cashier receives the quantity 5 as input.",
        [
          ["Accept the quantity.", "Input reading attempts a conversion."],
          [
            "Check that it is a number.",
            "Failed conversion must be handled before calculation.",
          ],
          ["Double the order.", "With input 5 the computed output is 10."],
        ],
        "Use the order quantity to explain input validation before arithmetic.",
      ],
    ),
    unit(
      "scope-lifetime",
      "Scope, lifetime & local state",
      I,
      "Scope determines where a name can be used; lifetime determines when its object exists. A block-local variable can shadow an outer name, but it is a different object. Avoid returning a pointer or reference to an expired local object. Prefer explicit parameters over hidden global state.",
      [
        P(
          `  int score = 4;\n  { int score = 9; (void)score; }\n  ${O("score")}`,
        ),
        "4",
        "9",
        "13",
        "0",
      ],
      [
        ["Scope", "The region in which a name can be used"],
        ["Lifetime", "The period during which an object exists"],
        ["Shadowing", "An inner declaration hides an outer name"],
      ],
      [
        "Create the outer score",
        "Use a separate inner score",
        "Read the outer score after the block",
      ],
      [
        "Did the inner declaration update the outer score?",
        "No, it created a different local object",
        "Yes, all same names share storage",
        "Yes, after the block closes",
        "The outer score remains 4. A matching name is not proof of matching storage.",
      ],
      [
        [
          "Use one score variable and update it from 4 to 9 in a block.",
          P(`  int score = 4; { score = 9; } ${O("score")}`),
          ["Do not redeclare score", "Expect 9"],
        ],
        [
          "Write a function that returns a calculated value rather than an address of a local variable.",
          P(
            `  ${O("double_value(3)")}`,
            "int double_value(int n) { return n * 2; }",
          ),
          ["Return the value", "No dangling local address"],
        ],
      ],
      [
        "Two rooms use separate scoreboards",
        "Both rooms label a board score, but each has its own board.",
        [
          ["Write 4 on the main board.", "The outer variable is one object."],
          [
            "Write 9 on the second room's board.",
            "The inner declaration is another object.",
          ],
          ["Return to the main room.", "The original board still reads 4."],
        ],
        "Explain scope and shadowing using the two different boards.",
      ],
    ),
    unit(
      "recursion",
      "Recursion & termination",
      I,
      "A recursive function calls itself on a smaller problem. A base case stops the calls; each other case must move toward it. Calls consume stack space, so use iteration when input depth may be large. Validate inputs against the function's intended domain.",
      [
        P(
          `  ${O("sum_to(3)")}`,
          "int sum_to(int n) { return n <= 0 ? 0 : n + sum_to(n - 1); }",
        ),
        "6",
        "3",
        "9",
        "0",
      ],
      [
        ["Base case", "A case that returns without another recursive call"],
        [
          "Recursive case",
          "A case that solves a smaller version of the problem",
        ],
        ["Call stack", "Storage for active function calls"],
      ],
      [
        "Reduce the argument toward zero",
        "Return zero at the base case",
        "Combine values while calls return",
      ],
      [
        "What guarantees termination for nonnegative input here?",
        "Each call reduces n until the base case",
        "Recursion always stops automatically",
        "The output statement",
        "sum_to(3) is 3 + 2 + 1 + 0, which is 6.",
      ],
      [
        [
          "Implement factorial for small nonnegative n.",
          "int factorial(int n) { return n <= 1 ? 1 : n * factorial(n - 1); }",
          [
            "State a small-input limit to avoid integer overflow",
            "Use a base case",
          ],
        ],
        [
          "Replace recursive sum with a loop.",
          "int sum_to(int n) { int total = 0; for (int i = 1; i <= n; ++i) total += i; return total; }",
          ["Bound the loop", "Same result for nonnegative n"],
        ],
      ],
      [
        "Count a stack of three parcels",
        "A worker counts one parcel and asks for the count of the smaller remaining stack.",
        [
          ["Remove one parcel.", "The recursive problem gets smaller."],
          ["Stop at an empty stack.", "The base case contributes zero."],
          [
            "Add the parcel counts back.",
            "Returning calls combine partial results.",
          ],
        ],
        "Explain recursion and its stopping rule using the parcel stack.",
      ],
    ),
    unit(
      "structs-enums",
      "Structs, enums & modelling data",
      I,
      "A struct groups related fields into a value; an enum names a set of alternatives. Use meaningful field names instead of parallel arrays whose positions can drift. A tagged design pairs a choice with data valid for that choice. Union members share storage and require careful tracking of the active interpretation.",
      [
        P(
          cpp
            ? "  Item item{3, 5}; std::cout << item.quantity * item.price;"
            : '  struct Item item = {3, 5}; printf("%d", item.quantity * item.price);',
          "struct Item { int quantity; int price; };",
        ),
        "15",
        "8",
        "3",
        "5",
      ],
      [
        ["Struct", "A value grouping related named fields"],
        ["Field", "A named member of structured data"],
        ["Enum", "Named alternatives for a choice"],
      ],
      [
        "Group quantity and price",
        "Read the item's fields",
        "Compute the item total",
      ],
      [
        "Why group quantity and price?",
        "They describe one item together",
        "It makes all fields the same value",
        "It removes types",
        "The item has quantity 3 and price 5; its total is 15.",
      ],
      [
        [
          "Model a point with x and y fields.",
          "struct Point { int x; int y; };",
          ["Two named coordinates", "One grouped value"],
        ],
        [
          "Define named order states.",
          "enum OrderState { Pending, Ready, Delivered };",
          [
            "Use distinct named alternatives",
            "Do not confuse status with quantity",
          ],
        ],
      ],
      [
        "An item card keeps related details together",
        "One order card records quantity 3 and unit price 5.",
        [
          [
            "Keep both details on the card.",
            "A struct keeps fields belonging to one entity together.",
          ],
          [
            "Read each labelled field.",
            "Field names identify different roles.",
          ],
          [
            "Calculate the card total.",
            "Three units at five each cost fifteen.",
          ],
        ],
        "Explain why one structured item is clearer than unrelated values.",
      ],
    ),
    unit(
      "files",
      "File handling & cleanup",
      I,
      cpp
        ? "File streams connect a program to stored data. Check open/read failures and understand text versus binary access. RAII closes an owned stream when its scope ends. Clearing an error flag or seeking changes stream state; do not assume all reads succeed."
        : "FILE operations open, read, write and close streams. Check fopen/tmpfile results before use and distinguish end-of-file from a read error. fclose releases the stream; cleanup must happen on every relevant path. These examples assume a temporary file can be created.",
      [
        cpp
          ? '#include <iostream>\n#include <sstream>\nint main() { std::istringstream input("7"); int n; if (input >> n) std::cout << n; }'
          : '#include <stdio.h>\nint main(void) { FILE *f = tmpfile(); if (!f) return 1; fputs("7", f); rewind(f); int n; if (fscanf(f, "%d", &n) == 1) printf("%d", n); fclose(f); return 0; }',
        "7",
        "0",
        "1",
        "Error",
      ],
      [
        ["Stream", "An interface for reading or writing data"],
        ["Read check", "Verification that the requested data was obtained"],
        ["Cleanup", "Releasing the stream resource when finished"],
      ],
      [
        "Prepare the data stream",
        "Read and verify the number",
        "Release owned resources",
      ],
      [
        "Should a failed open be used as a valid stream?",
        "No, handle the failure first",
        "Yes, it becomes an empty file",
        "Only for numbers",
        "With the stated successful setup the read value is 7; failure checks protect the other path.",
      ],
      [
        [
          "Open a report file for writing and close it safely.",
          cpp
            ? '#include <fstream>\nint main() { std::ofstream f("report.txt"); if (!f) return 1; f << "Total: 7"; return f ? 0 : 1; }'
            : '#include <stdio.h>\nint main(void) { FILE *f = fopen("report.txt", "w"); if (!f) return 1; int ok = fputs("Total: 7", f); int closed = fclose(f); return ok == EOF || closed != 0; }',
          ["Check creation", "Check write/close outcome where applicable"],
        ],
        [
          "Read a whole number from a text file with a failure branch.",
          cpp
            ? '#include <fstream>\nint main() { std::ifstream f("score.txt"); int n; if (!(f >> n)) return 1; return 0; }'
            : '#include <stdio.h>\nint main(void) { FILE *f = fopen("score.txt", "r"); if (!f) return 1; int n; int ok = fscanf(f, "%d", &n); fclose(f); return ok == 1 ? 0 : 1; }',
          ["Check reading", "Always release the opened file"],
        ],
      ],
      [
        "Open, read and close a report folder",
        "A worker opens a report folder, reads a valid score and returns the folder.",
        [
          ["Check the folder is available.", "Opening a resource can fail."],
          [
            "Verify the score can be read.",
            "A valid stream does not guarantee valid contents.",
          ],
          [
            "Return the folder when finished.",
            "Closing or RAII releases the owned resource.",
          ],
        ],
        "Explain the separate open, read and cleanup checks using the report folder.",
      ],
    ),
    unit(
      "bitwise",
      "Bitwise operations & flags",
      A,
      "Bitwise operators work on integer bit patterns. Use unsigned values for flag masks and shifts, and keep shift counts within the type's width. AND tests shared bits; OR combines flags. Logical operators instead reason about true/false conditions.",
      [
        P(
          `  unsigned int flags = 1u | 4u;\n  ${cpp ? "std::cout << (flags & 4u);" : 'printf("%u", flags & 4u);'}`,
        ),
        "4",
        "5",
        "1",
        "0",
      ],
      [
        ["Mask", "A bit pattern used to select particular bits"],
        ["Bitwise OR", "Combines the set bits of two values"],
        ["Bitwise AND", "Keeps only bits set in both values"],
      ],
      [
        "Combine the flags",
        "Apply the selected mask",
        "Inspect the retained bits",
      ],
      [
        "Which operation tests the 4u flag?",
        "flags & 4u",
        "flags + 4u",
        "flags == 0u",
        "The AND result is 4 because that bit is set in the combined flags.",
      ],
      [
        [
          "Combine flags 1u and 2u.",
          "unsigned int flags = 1u | 2u;",
          ["Use bitwise OR", "Result is 3"],
        ],
        [
          "Clear the 2u flag from flags.",
          "flags &= ~2u;",
          ["Complement the mask", "AND clears just the selected bit"],
        ],
      ],
      [
        "A panel has independent indicator switches",
        "Switches represent the values one and four.",
        [
          ["Turn both switches on.", "OR combines independent bits."],
          ["Inspect only the four switch.", "A mask selects that bit."],
          [
            "Ignore the other switch.",
            "AND retains just the selected set bit.",
          ],
        ],
        "Explain a bit mask using independent switches on the panel.",
      ],
    ),
  ];
  topics[1]!.predictionPrompt =
    "Assume the user supplies the valid input 5. What is displayed?";
  topics.push(...(cpp ? cppSpecific(P, O) : cSpecific(P, O)));
  return topics;
}
type Program = (
  body: string,
  declarations?: string,
  headers?: string,
) => string;
type Output = (value: string) => string;
function cppSpecific(P: Program, O: Output): TopicSeed[] {
  return [
    unit(
      "references-const",
      "References, pointers & const",
      "Intermediate",
      "A reference aliases an existing object and must be initialized. A pointer can hold an address or be null and needs validity checks before dereferencing. const references support read-only access without copying. Neither a raw pointer nor a reference alone extends the lifetime of every referenced object.",
      [
        P("  int score=4; int &alias=score; alias=9; std::cout << score;"),
        "9",
        "4",
        "13",
        "0",
      ],
      [
        ["Reference", "An alias bound to an existing object"],
        ["Pointer", "An object that stores an address or a null value"],
        ["Const reference", "An alias permitting read-only access through it"],
      ],
      [
        "Create a live score",
        "Bind an alias to that score",
        "Update the original through the alias",
      ],
      [
        "Is alias a separate copy of score?",
        "No, it refers to the same object",
        "Yes, always",
        "Only when assigned",
        "Writing nine through alias updates score because both names refer to one object.",
      ],
      [
        [
          "Write a function incrementing a value through a reference.",
          "void increment(int &value) { ++value; }",
          ["Pass a live object", "The caller observes the update"],
        ],
        [
          "Write a read-only string length function.",
          "std::size_t length(const std::string &text) { return text.size(); }",
          ["Include string", "Do not return a dangling reference"],
        ],
      ],
      [
        "Two labels refer to one scoreboard",
        "A main label and an alias label both identify the same board.",
        [
          [
            "Bind the second label to the board.",
            "A reference names the existing object.",
          ],
          [
            "Write nine using that label.",
            "The alias changes the same storage.",
          ],
          [
            "Read the main label.",
            "The value is nine, not an independent copy.",
          ],
        ],
        "Explain a reference using two labels on one object.",
      ],
    ),
    unit(
      "raii",
      "RAII & smart-pointer ownership",
      "Advanced",
      "RAII binds resource cleanup to an object's lifetime. unique_ptr owns one object exclusively and deletes it when that owner is destroyed; transfer ownership with a move. shared_ptr is for genuine shared lifetime requirements and can leak through ownership cycles. Prefer clear ownership over unmanaged new/delete pairs.",
      [
        P(
          "  auto value=std::make_unique<int>(7); std::cout << *value;",
          "",
          "#include <memory>",
        ),
        "7",
        "0",
        "Address",
        "Nothing",
      ],
      [
        [
          "RAII",
          "Resource lifetime managed by object construction and destruction",
        ],
        ["unique_ptr", "An exclusive owning smart pointer"],
        ["Ownership", "Responsibility for keeping and releasing a resource"],
      ],
      [
        "Create an owning object",
        "Use the live resource",
        "Release it when its owner leaves scope",
      ],
      [
        "Does unique_ptr permit unrestricted copying of its ownership?",
        "No, exclusive ownership is transferred by moving",
        "Yes, each copy deletes the object",
        "Only for integers",
        "The managed integer contains seven; cleanup follows the owner's lifetime.",
      ],
      [
        [
          "Own an integer 9 without a raw delete.",
          "auto value=std::make_unique<int>(9);",
          ["Include memory", "Let RAII release it"],
        ],
        [
          "Transfer unique ownership to another variable.",
          "auto next=std::move(value);",
          ["Include utility", "Do not dereference the emptied original owner"],
        ],
      ],
      [
        "One custodian manages a rented tool",
        "A custodian owns responsibility for returning a rented tool.",
        [
          [
            "Assign a responsible custodian.",
            "An owning object controls the resource lifetime.",
          ],
          [
            "Use the tool while the custodian owns it.",
            "Access depends on a live resource.",
          ],
          [
            "Return it when responsibility ends.",
            "The destructor performs cleanup automatically.",
          ],
        ],
        "Explain RAII and exclusive ownership using a custodian and rented tool.",
      ],
    ),
    unit(
      "constructors",
      "Constructors, destructors & invariants",
      "Intermediate",
      "Constructors establish valid object state; member initializer lists initialize members before the constructor body. Destructors release owned resources. Define class invariants and keep public operations from violating them. Prefer the rule of zero when standard owning members already manage copying and cleanup.",
      [
        P(
          "  Counter c(3); c.add(); std::cout << c.value();",
          "class Counter { int count; public: explicit Counter(int n):count(n) {} void add(){++count;} int value() const {return count;} };",
        ),
        "4",
        "3",
        "1",
        "0",
      ],
      [
        ["Constructor", "Initializes a new object's state"],
        ["Invariant", "A condition valid objects must maintain"],
        ["Destructor", "Runs when the object's lifetime ends"],
      ],
      [
        "Initialize the object",
        "Apply a valid state change",
        "Read the object's current state",
      ],
      [
        "When should an invariant be established?",
        "During construction",
        "Only after destruction",
        "Only while printing",
        "The counter starts at three and increments once to four.",
      ],
      [
        [
          "Define an initialized counter with a const accessor.",
          "class Counter { int n=0; public: int value() const { return n; } };",
          ["Initialize the member", "Accessor does not mutate state"],
        ],
        [
          "Reject a negative opening balance in a constructor.",
          'class Wallet { int balance; public: explicit Wallet(int n):balance(n) { if(n<0) throw std::invalid_argument("negative"); } };',
          ["Include stdexcept", "Invalid construction throws"],
        ],
      ],
      [
        "Open a valid account before allowing transactions",
        "A counter account is opened with a known starting value.",
        [
          ["Set the opening value.", "The constructor establishes state."],
          [
            "Permit a controlled increment.",
            "Public operations preserve the invariant.",
          ],
          [
            "Read the updated value.",
            "A const accessor observes without changing it.",
          ],
        ],
        "Explain why valid starting state and controlled operations belong in a class.",
      ],
    ),
    unit(
      "polymorphism",
      "Inheritance & virtual dispatch",
      "Advanced",
      "Inheritance can express a substitutable interface. Virtual functions choose an override from the dynamic object type. A base intended for polymorphic deletion needs a virtual destructor. Prefer composition for reuse when there is no valid is-a relationship; copying a derived object into a base value can slice away derived state.",
      [
        P(
          "  Premium item; const Item &base=item; std::cout << base.price();",
          "struct Item { virtual int price() const {return 5;} virtual ~Item()=default; };\nstruct Premium: Item { int price() const override {return 9;} };",
        ),
        "9",
        "5",
        "14",
        "0",
      ],
      [
        [
          "Virtual function",
          "A function whose override is selected dynamically",
        ],
        [
          "Override",
          "A derived implementation matching a base virtual function",
        ],
        ["Composition", "Building an object from other objects it contains"],
      ],
      [
        "Create the derived object",
        "Access it through the base interface",
        "Dispatch to the derived override",
      ],
      [
        "Why is nine returned through base?",
        "price is virtual and the object is Premium",
        "References always add four",
        "The base name changes the data",
        "Dynamic dispatch selects Premium::price even through a base reference.",
      ],
      [
        [
          "Declare an abstract pricing interface.",
          "struct Pricing { virtual int price() const=0; virtual ~Pricing()=default; };",
          ["Use a pure virtual operation", "Use a virtual destructor"],
        ],
        [
          "Implement a fixed-price override.",
          "struct Fixed: Pricing { int price() const override {return 7;} };",
          [
            "Match const and return type",
            "Use override to check the signature",
          ],
        ],
      ],
      [
        "One service desk accepts different pricing plans",
        "A service desk asks every plan for its price.",
        [
          [
            "Use a shared pricing contract.",
            "The base interface defines the required operation.",
          ],
          ["Supply a premium plan.", "A derived object supplies an override."],
          [
            "Ask through the contract.",
            "Virtual dispatch selects the actual plan's behavior.",
          ],
        ],
        "Explain why one interface can use different implementations without changing the caller.",
      ],
    ),
    unit(
      "templates",
      "Templates & generic constraints",
      "Advanced",
      "Templates describe code parameterized by types or values. Instantiation produces suitable code for supplied arguments. The operations used by a template impose requirements on those arguments; modern concepts can make requirements explicit. Generic code still needs meaningful semantics and tests for its intended types.",
      [
        P(
          "  std::cout << larger(3,7);",
          "template<class T> T larger(T a,T b) { return a>b ? a:b; }",
        ),
        "7",
        "3",
        "10",
        "0",
      ],
      [
        ["Template", "A definition parameterized by types or values"],
        ["Instantiation", "Forming code for supplied template arguments"],
        [
          "Requirement",
          "An operation or property the supplied type must support",
        ],
      ],
      [
        "Supply matching argument types",
        "Instantiate the comparison logic",
        "Return the larger value",
      ],
      [
        "What operation must T support in larger?",
        "A meaningful greater-than comparison",
        "Only printing",
        "Only a default filename",
        "The integer instantiation compares three with seven and returns seven.",
      ],
      [
        [
          "Write a generic function returning its argument doubled.",
          "template<class T> T twice(T value) { return value+value; }",
          ["Document addition as a requirement", "Test intended numeric types"],
        ],
        [
          "Write a generic pair holding two values of the same type.",
          "template<class T> struct Pair { T first; T second; };",
          ["Instantiate with an intended type", "Initialize both members"],
        ],
      ],
      [
        "One comparison recipe works for several item types",
        "A recipe compares two measurements of the same kind.",
        [
          [
            "Choose the measurement type.",
            "The template argument identifies the type.",
          ],
          [
            "Ensure that type can be compared.",
            "Used operations impose requirements.",
          ],
          [
            "Apply the recipe to three and seven.",
            "The instantiated function selects seven.",
          ],
        ],
        "Explain a template as a reusable recipe with requirements on its ingredients.",
      ],
    ),
    unit(
      "algorithms",
      "Iterators & standard algorithms",
      "Intermediate",
      "Iterators identify positions in a range. Most standard algorithms accept a half-open range whose end is excluded. sort orders elements; find returns the end iterator when no match is found. Understand iterator invalidation when a container changes and prefer library algorithms over fragile manual traversal.",
      [
        P(
          "  std::vector<int> values{3,1,2}; std::sort(values.begin(),values.end()); std::cout << values.front();",
          "",
          "#include <vector>\n#include <algorithm>",
        ),
        "1",
        "3",
        "2",
        "0",
      ],
      [
        ["Iterator", "A position used to traverse a range"],
        ["Half-open range", "A range including begin and excluding end"],
        ["Algorithm", "Reusable logic operating on a supplied range"],
      ],
      [
        "Identify the complete range",
        "Sort its elements",
        "Read the smallest first value",
      ],
      [
        "Is the end iterator an element to read?",
        "No, it marks the excluded boundary",
        "Yes, it is always the last value",
        "Only after sorting",
        "Sorting produces one, two, three; the first value is one.",
      ],
      [
        [
          "Sort a vector in ascending order.",
          "std::sort(values.begin(),values.end());",
          ["Include algorithm", "Supply a valid full range"],
        ],
        [
          "Find seven and check whether it exists.",
          "auto found=std::find(values.begin(),values.end(),7); bool exists=found!=values.end();",
          ["Do not dereference end", "Interpret the not-found case"],
        ],
      ],
      [
        "Arrange numbered cards in order",
        "Three cards show three, one and two.",
        [
          [
            "Mark the full collection.",
            "Begin and end define a half-open range.",
          ],
          ["Arrange the cards.", "sort applies the ordering rule."],
          ["Read the first card.", "The smallest value is one."],
        ],
        "Explain a half-open range and sorting using the card collection.",
      ],
    ),
    unit(
      "maps-sets",
      "Maps, sets & lookup",
      "Intermediate",
      "Maps associate keys with values; sets store unique keys. Ordered and unordered containers offer different ordering and complexity guarantees. map operator[] can insert a missing key, so use find or at when accidental insertion is unwanted. Equality and hashing must agree for unordered keys.",
      [
        P(
          '  std::map<std::string,int> stock{{"pen",3}}; std::cout << stock.at("pen");',
          "",
          "#include <map>\n#include <string>",
        ),
        "3",
        "1",
        "pen",
        "0",
      ],
      [
        ["Key", "A value identifying an entry"],
        ["Map", "A container associating keys with values"],
        ["Set", "A container keeping unique keys"],
      ],
      [
        "Store the keyed stock entry",
        "Look up the pen key",
        "Read its associated quantity",
      ],
      [
        "What can operator[] do for a missing map key?",
        "Insert a default-initialized entry",
        "Always return an error without change",
        "Sort all keys backwards",
        "The existing pen key maps to quantity three; at would throw if it were absent.",
      ],
      [
        [
          "Store unique product identifiers.",
          "std::set<int> ids{3,3,7};",
          ["Include set", "Duplicate three is retained only once"],
        ],
        [
          "Check for a product without inserting it.",
          'auto it=stock.find("pen"); bool present=it!=stock.end();',
          ["Do not use operator[] for this check", "Handle absence"],
        ],
      ],
      [
        "A stock register uses product labels",
        "The register associates pen with quantity three.",
        [
          ["Write a product label.", "The label is the key."],
          ["Attach its stock quantity.", "The map keeps the associated value."],
          [
            "Look up the same label.",
            "Lookup retrieves three without searching unrelated fields.",
          ],
        ],
        "Explain the difference between a keyed register and a set of unique labels.",
      ],
    ),
    unit(
      "lambdas",
      "Lambdas & capture lifetime",
      "Advanced",
      "A lambda defines a small callable near its use. Captures can copy values or refer to existing objects. Reference captures must not outlive their referenced objects. Prefer explicit captures when lifetime matters; callable type erasure with std::function can add overhead and is not required for every lambda.",
      [
        P(
          "  int extra=3; auto add=[extra](int n){return n+extra;}; extra=9; std::cout << add(4);",
        ),
        "7",
        "13",
        "4",
        "3",
      ],
      [
        ["Lambda", "An inline callable object"],
        ["Value capture", "Keeps a copied value inside the callable"],
        [
          "Reference capture",
          "Refers to an external object whose lifetime must be valid",
        ],
      ],
      [
        "Copy three into the capture",
        "Change the unrelated external value",
        "Call with the retained captured value",
      ],
      [
        "Why does changing extra not change this lambda's result?",
        "It captured extra by value",
        "Lambdas cannot use integers",
        "All variables are constant",
        "The retained three plus four is seven, even after the outer variable changes.",
      ],
      [
        [
          "Capture an offset of two by value.",
          "int offset=2; auto adjust=[offset](int n){return n+offset;};",
          ["Use an explicit value capture", "adjust(5) returns seven"],
        ],
        [
          "Count values over five with an algorithm and lambda.",
          "auto count=std::count_if(values.begin(),values.end(),[](int n){return n>5;});",
          ["Include algorithm", "The predicate states one clear rule"],
        ],
      ],
      [
        "Keep a snapshot of a discount rule",
        "A calculator keeps the offset three when the rule is created.",
        [
          ["Copy the original offset.", "Value capture retains a snapshot."],
          [
            "Change the external setting later.",
            "The snapshot is a different stored value.",
          ],
          ["Apply the saved rule to four.", "The result remains seven."],
        ],
        "Explain value capture versus a live reference using a saved discount setting.",
      ],
    ),
    unit(
      "exceptions",
      "Exceptions & exception-safe cleanup",
      "Advanced",
      "Exceptions transfer control to a matching handler when a function cannot meet its contract. Catch by const reference for ordinary standard exceptions. Stack unwinding destroys constructed automatic objects, making RAII important. Do not use exceptions as a replacement for all ordinary branching or swallow failures without preserving a useful outcome.",
      [
        '#include <iostream>\n#include <stdexcept>\nint main() { try { throw std::runtime_error("Unavailable"); } catch(const std::exception &e) { std::cout << e.what(); } }',
        "Unavailable",
        "Success",
        "0",
        "Nothing",
      ],
      [
        ["Throw", "Reports exceptional failure and transfers control"],
        ["Handler", "A matching catch block that deals with the failure"],
        [
          "Unwinding",
          "Destruction of automatic objects as calls exit exceptionally",
        ],
      ],
      [
        "Report the failure",
        "Find a compatible handler",
        "Present the handled error message",
      ],
      [
        "How should owned resources survive exceptional exits?",
        "Manage their cleanup with RAII",
        "Never release them",
        "Only use global variables",
        "The handler displays Unavailable, and RAII objects still receive cleanup during unwinding.",
      ],
      [
        [
          "Throw invalid_argument for a negative quantity.",
          'void check(int n) { if(n<0) throw std::invalid_argument("negative quantity"); }',
          ["Include stdexcept", "State valid input expectations"],
        ],
        [
          "Catch and display a standard exception by const reference.",
          "try { check(-1); } catch(const std::exception &e) { std::cout << e.what(); }",
          [
            "Keep a useful failure outcome",
            "Do not slice the exception by value",
          ],
        ],
      ],
      [
        "Send a failed order to a support desk",
        "An unavailable item cannot complete the usual order process.",
        [
          [
            "Report the failure.",
            "throw transfers control away from the failed operation.",
          ],
          ["Route to support.", "A matching catch handles that exception."],
          [
            "Return borrowed tools on the way.",
            "RAII cleanup also occurs on exceptional exits.",
          ],
        ],
        "Explain handlers and cleanup using a failed order going to support.",
      ],
    ),
    unit(
      "moves",
      "Copying, moving & value semantics",
      "Advanced",
      "Copying creates a separate value; moving can transfer owned resources. std::move is a cast enabling move-aware overloads, not a transfer by itself. A moved-from standard container remains valid but its contents are not generally specified. Prefer the rule of zero and never assume a moved-from object retains its original contents.",
      [
        P(
          "  std::vector<int> first{7}; auto next=std::move(first); std::cout << next.front();",
          "",
          "#include <vector>\n#include <utility>",
        ),
        "7",
        "0",
        "1",
        "Nothing",
      ],
      [
        ["Copy", "Creates a separate value from an existing value"],
        ["Move", "Can transfer resources into a destination value"],
        [
          "Moved-from state",
          "A valid state whose contents may no longer be specified",
        ],
      ],
      [
        "Create the owning source",
        "Move-construct the destination",
        "Use the destination's transferred value",
      ],
      [
        "Does std::move alone transfer resources?",
        "No, the selected operation performs the move",
        "Yes, it always deletes the source",
        "Only for integers",
        "Constructing next performs the move; next contains the original value seven.",
      ],
      [
        [
          "Make an independent copy of a vector.",
          "auto copied=values;",
          ["Copy the elements", "Changing copied does not change values"],
        ],
        [
          "Move a vector into a new owner and then safely reuse the old object.",
          "auto next=std::move(values); values.clear(); values.push_back(2);",
          [
            "Do not assume old contents",
            "Use operations valid on the moved-from container",
          ],
        ],
      ],
      [
        "Transfer a box instead of duplicating its contents",
        "A worker transfers responsibility for a box to another worker.",
        [
          [
            "Identify the original owner.",
            "The source value owns its resources.",
          ],
          [
            "Construct the new owner by transfer.",
            "A move operation can avoid copying the resources.",
          ],
          [
            "Use the new owner's contents.",
            "Do not rely on unspecified contents of the old owner.",
          ],
        ],
        "Explain copying versus moving using duplicating and transferring a box.",
      ],
    ),
    unit(
      "threads",
      "Threads, synchronization & safe results",
      "Advanced",
      "A thread runs work concurrently with other threads. Join owned threads before their lifetime ends when using std::thread. Protect shared mutable data with suitable synchronization; volatile is not a mutex. A result read after joining observes completed work. Production concurrency also needs cancellation, error handling and clear ownership.",
      [
        "#include <iostream>\n#include <thread>\nint main() { int result=0; std::thread worker([&result]{result=7;}); worker.join(); std::cout << result; }",
        "7",
        "0",
        "1",
        "Nothing",
      ],
      [
        ["Thread", "A concurrent execution flow"],
        ["Join", "Waits for an owned thread to finish"],
        ["Mutex", "Coordinates exclusive access to shared mutable state"],
      ],
      [
        "Start the worker",
        "Join it before reading its result",
        "Read the completed value",
      ],
      [
        "May this result be read concurrently without synchronization?",
        "No, synchronize completion or shared access",
        "Yes, int is always safe",
        "Only with volatile",
        "Joining completes the worker before the main thread reads seven; compile with appropriate thread support.",
      ],
      [
        [
          "Protect an increment shared by workers.",
          "std::mutex lock; int count=0; auto increment=[&]{std::lock_guard<std::mutex> guard(lock); ++count;};",
          ["Include mutex", "All shared accesses use the same synchronization"],
        ],
        [
          "Start one worker and wait for completion.",
          "std::thread worker(increment); worker.join();",
          ["Include thread", "Keep referenced objects alive until joining"],
        ],
      ],
      [
        "Wait for a colleague's completed report",
        "A colleague prepares a report while the main desk handles other work.",
        [
          [
            "Start the colleague's task.",
            "A thread introduces another execution flow.",
          ],
          ["Wait before reading the report.", "Join synchronizes completion."],
          [
            "Read the finished result.",
            "The report value is available after the work completes.",
          ],
        ],
        "Explain why shared state needs synchronization and why joining matters.",
      ],
    ),
    ...nativeProjects(P, O, true),
  ];
}
function cSpecific(P: Program, O: Output): TopicSeed[] {
  return [
    unit(
      "multidimensional-arrays",
      "Multidimensional arrays & traversal",
      "Intermediate",
      "A two-dimensional array stores fixed rows of elements. Each subscript must remain within its own bound. Nested loops visit row and column positions. Passing such arrays to a function requires enough type information to compute row offsets correctly.",
      [
        P('  int grid[2][2] = {{1, 2}, {3, 4}}; printf("%d", grid[1][0]);'),
        "3",
        "1",
        "4",
        "2",
      ],
      [
        ["Row", "A group selected by the first index"],
        ["Column", "A position selected by the second index"],
        ["Bounds", "The valid positions in each dimension"],
      ],
      [
        "Select the second row",
        "Select its first column",
        "Read the selected element",
      ],
      [
        "What is the valid last column index in this grid?",
        "1",
        "2",
        "4",
        "The two-column dimension has indices zero and one. grid[1][0] contains 3.",
      ],
      [
        [
          "Sum all four grid elements.",
          P(
            '  int grid[2][2]={{1,2},{3,4}}; int total=0; for(int r=0;r<2;++r) for(int c=0;c<2;++c) total+=grid[r][c]; printf("%d",total);',
          ),
          ["Respect both bounds", "Expect 10"],
        ],
        [
          "Change the top-right element to 7.",
          "int grid[2][2]={{1,2},{3,4}}; grid[0][1]=7;",
          ["Use row zero", "Use column one"],
        ],
      ],
      [
        "Find a seat in a two-row seating plan",
        "A small seating plan has two rows and two seats in each row.",
        [
          ["Choose the second row.", "The first index is one."],
          ["Choose the first seat.", "The second index is zero."],
          ["Read its stored number.", "Two indices locate one element."],
        ],
        "Explain two-dimensional indexing using the row and seat of a seating plan.",
      ],
    ),
    unit(
      "dynamic-memory",
      "Dynamic allocation & ownership",
      "Advanced",
      "malloc requests storage and can return null. Initialize allocated data before reading it, track the number of elements and release owned storage once with free. Check size calculations for overflow in real programs. Access after free and double-free are invalid; setting one pointer to null does not repair other aliases.",
      [
        P(
          '  int *p = malloc(sizeof *p); if (!p) return 1; *p=7; printf("%d",*p); free(p);',
          "",
          "#include <stdlib.h>",
        ),
        "7",
        "0",
        "Address",
        "Nothing",
      ],
      [
        [
          "Allocation",
          "Requesting storage whose lifetime is managed explicitly",
        ],
        ["Null check", "Handling an unsuccessful allocation"],
        ["free", "Releases a live allocation owned by the program"],
      ],
      [
        "Allocate and check the result",
        "Initialize and use the storage",
        "Free it after its last use",
      ],
      [
        "May p be dereferenced after free(p)?",
        "No, that storage is no longer valid to use",
        "Yes, until its value changes",
        "Only if p is non-null",
        "Assuming allocation succeeds, the initialized value is 7. Ownership requires a single release after its last use.",
      ],
      [
        [
          "Allocate room for three integers and initialize them.",
          "int *a=malloc(3 * sizeof *a); if (!a) return 1; for(int i=0;i<3;++i) a[i]=i; free(a);",
          ["Include stdlib.h", "Check allocation", "Free once"],
        ],
        [
          "Release an owned integer allocation and clear its local pointer.",
          "free(p); p=NULL;",
          [
            "p must name a live owned allocation before release",
            "Do not use aliases afterwards",
          ],
        ],
      ],
      [
        "Rent a storage locker and return it",
        "A worker rents a temporary locker for a parcel.",
        [
          [
            "Check a locker was allocated.",
            "A request can fail, just like malloc.",
          ],
          [
            "Place the parcel inside before reading it.",
            "Allocated memory needs initialization.",
          ],
          [
            "Return the locker after use.",
            "free ends the right to use that storage.",
          ],
        ],
        "Explain allocation, initialization and release using the rented locker.",
      ],
    ),
    unit(
      "pointer-arithmetic",
      "Pointer arithmetic & array bounds",
      "Advanced",
      "Adding one to an element pointer advances by one element of its pointed-to type. Arithmetic must stay within the same array or its one-past-end position; one-past-end may be compared but not dereferenced. Pointer subtraction is meaningful within one array. Pointer size is not an array length.",
      [
        P('  int values[3]={4,7,9}; int *p=values; printf("%d",*(p+1));'),
        "7",
        "4",
        "9",
        "1",
      ],
      [
        [
          "Element offset",
          "Movement measured in elements of the pointed-to type",
        ],
        [
          "One-past-end",
          "A position after the final element that cannot be dereferenced",
        ],
        ["Array bound", "The limit of valid element access"],
      ],
      [
        "Point to the first element",
        "Advance by one element",
        "Read the second element",
      ],
      [
        "Can values + 3 be dereferenced here?",
        "No, it is one-past-end",
        "Yes, it is the last element",
        "Only for printing",
        "The valid elements are offsets zero through two; p + 1 points to the value 7.",
      ],
      [
        [
          "Sum three elements using a bounded pointer loop.",
          "int values[3]={4,7,9}; int total=0; for(int *p=values;p!=values+3;++p) total+=*p;",
          ["Stop before dereferencing the end", "Expect 20"],
        ],
        [
          "Read the last element safely.",
          "int last=values[2];",
          ["Confirm the length is three", "Last index is length minus one"],
        ],
      ],
      [
        "Move between three labelled shelves",
        "Shelves contain the values four, seven and nine.",
        [
          ["Start at the first shelf.", "The pointer starts at offset zero."],
          ["Move one shelf along.", "Pointer addition advances one element."],
          [
            "Stop before stepping outside the shelf set.",
            "Array bounds limit valid dereferencing.",
          ],
        ],
        "Explain element offsets and the end boundary using these shelves.",
      ],
    ),
    unit(
      "function-pointers",
      "Function pointers & callbacks",
      "Advanced",
      "A function pointer stores a compatible function address. Its parameter and return types must match the called function. A callback lets an algorithm receive behavior as an argument. Avoid incompatible casts; calling through the wrong function type is not a safe shortcut.",
      [
        P(
          '  int (*operation)(int)=twice; printf("%d",operation(4));',
          "int twice(int n) { return n*2; }",
        ),
        "8",
        "4",
        "2",
        "Address",
      ],
      [
        ["Function pointer", "An address of a function with a compatible type"],
        ["Callback", "A function supplied for another routine to call"],
        ["Signature", "A function's parameter and return types"],
      ],
      [
        "Define a compatible function",
        "Store its address in the callback",
        "Call the selected operation",
      ],
      [
        "What must match for this function pointer?",
        "Its parameter and return types",
        "Its source filename",
        "Its variable name",
        "The selected function doubles four to eight; its type is int(int).",
      ],
      [
        [
          "Choose a callback that adds one.",
          "int next(int n) { return n+1; }\nint apply(int (*f)(int),int n) { return f(n); }",
          ["Keep the signature compatible", "apply(next,4) returns 5"],
        ],
        [
          "Write a routine that applies a supplied operation to 3.",
          "int apply_three(int (*f)(int)) { return f(3); }",
          [
            "Require a non-null valid callback",
            "Use the declared argument type",
          ],
        ],
      ],
      [
        "A workshop chooses a finishing machine",
        "The workshop sends value four to a machine that doubles it.",
        [
          [
            "Check the machine's input and output contract.",
            "The callback signature must match.",
          ],
          [
            "Select the machine.",
            "The function pointer identifies the operation.",
          ],
          ["Process the value.", "Calling the callback produces eight."],
        ],
        "Explain a callback as a chosen operation with a compatible contract.",
      ],
    ),
    unit(
      "preprocessor-build",
      "Headers, preprocessing & separate builds",
      "Advanced",
      "Headers declare interfaces shared between source files. Include guards prevent repeated header declarations; macros are token substitution and can evaluate arguments more than once. Compile source units and link their definitions into an executable. Keep function declarations compatible with implementations and prefer typed functions over complex macros.",
      [
        '#include <stdio.h>\n#define LIMIT 3\nint main(void) { printf("%d", LIMIT+1); return 0; }',
        "4",
        "3",
        "LIMIT",
        "1",
      ],
      [
        ["Header", "Shared declarations describing an interface"],
        ["Preprocessor", "Handles directives before ordinary compilation"],
        ["Linker", "Combines compiled definitions into a program"],
      ],
      [
        "Process the directive",
        "Compile the substituted expression",
        "Link and run the program",
      ],
      [
        "Does a function declaration supply its implementation?",
        "No, a compatible definition is also needed",
        "Yes, always",
        "Only in headers",
        "The macro LIMIT substitutes 3, so the displayed result is 4.",
      ],
      [
        [
          "Write an include guard around a function declaration.",
          "#ifndef SCORE_H\n#define SCORE_H\nint score(int n);\n#endif",
          ["Use a unique guard", "Declare the public interface"],
        ],
        [
          "Implement the declared score function in a source file.",
          '#include "score.h"\nint score(int n) { return n*2; }',
          [
            "Match the header signature",
            "Compile and link both relevant files",
          ],
        ],
      ],
      [
        "An instruction sheet connects separate workstations",
        "Each workstation uses the same specification for a score operation.",
        [
          [
            "Share the operation's contract.",
            "A header supplies compatible declarations.",
          ],
          [
            "Build each station's implementation.",
            "Source units compile separately.",
          ],
          [
            "Connect the stations.",
            "Linking resolves the program's definitions.",
          ],
        ],
        "Explain headers, compilation and linking with separate workstations sharing a contract.",
      ],
    ),
    unit(
      "errors-testing",
      "Error contracts, assertions & debugging",
      "Advanced",
      "C often reports failure with a return status and supplies a result through an output pointer. Document which status means success and check it at the call site. Assertions check programmer assumptions, not untrusted input; they can be disabled. Compiler warnings, debuggers and sanitizers help find defects but do not prove a program correct.",
      [
        P(
          '  int result; if (divide(8,2,&result)) printf("%d",result);',
          "int divide(int a,int b,int *out) { if (!out || b==0) return 0; *out=a/b; return 1; }",
        ),
        "4",
        "2",
        "1",
        "0",
      ],
      [
        ["Status", "An explicit success or failure indicator"],
        ["Output parameter", "A destination for a successful result"],
        ["Assertion", "A check of an internal programmer assumption"],
      ],
      [
        "Validate the operation inputs",
        "Return a success status and result",
        "Use the result only on success",
      ],
      [
        "Should user input validation rely only on assert?",
        "No, use explicit runtime checks",
        "Yes, assertions are always enabled",
        "Only for division",
        "The successful division stores 4; failure paths must not expose an uninitialized result.",
      ],
      [
        [
          "Return failure for an invalid array index.",
          "int read_at(const int *a,int length,int index,int *out) { if (!a || !out || index<0 || index>=length) return 0; *out=a[index]; return 1; }",
          ["Check both bounds", "Set output only on success"],
        ],
        [
          "Test division by zero and a valid result.",
          "#include <assert.h>\nint main(void) { int r; assert(!divide(8,0,&r)); assert(divide(8,2,&r) && r==4); return 0; }",
          [
            "Include the divide definition",
            "Use explicit failure checks in production callers",
          ],
        ],
      ],
      [
        "Only report a measured value after the check succeeds",
        "A technician checks a measurement before recording it.",
        [
          [
            "Validate the measurement conditions.",
            "The routine checks whether the operation is permitted.",
          ],
          [
            "Record success and the value.",
            "Status and output have separate roles.",
          ],
          [
            "Reject failed measurements.",
            "Callers must not use a result from a failed operation.",
          ],
        ],
        "Explain why a status check is separate from the returned measurement.",
      ],
    ),
    unit(
      "types-qualifiers",
      "sizeof, const & numeric limits",
      "Advanced",
      "sizeof measures object storage in bytes; it does not compute dynamic collection length. const prevents modification through a qualified access path, while volatile serves special observable-access requirements rather than thread synchronization. Integer ranges depend on type and implementation; signed overflow is undefined. Validate calculations and use suitable types.",
      [
        P(
          '  int values[3]={1,2,3}; printf("%zu", sizeof values / sizeof values[0]);',
        ),
        "3",
        "12",
        "1",
        "0",
      ],
      [
        ["sizeof", "Measures a type or object's byte size"],
        ["const", "Restricts modification through the qualified access path"],
        ["Numeric range", "The values representable by the chosen type"],
      ],
      [
        "Measure the whole array's storage",
        "Measure one element's storage",
        "Divide to obtain this fixed array's length",
      ],
      [
        "Does sizeof a pointer give its allocation length?",
        "No, it gives the pointer object's byte size",
        "Yes, always",
        "Only after malloc",
        "The division works for this actual fixed array, not for a pointer parameter.",
      ],
      [
        [
          "Declare a read-only price value.",
          "const int price=5;",
          ["Initialize the value", "Do not later assign through price"],
        ],
        [
          "Find the length of a local fixed array.",
          "int a[5]={0}; size_t length=sizeof a / sizeof a[0];",
          [
            "Include a declaration of size_t",
            "Do not use this formula on pointer parameters",
          ],
        ],
      ],
      [
        "A box has byte size and item count",
        "A box holds three equally sized items.",
        [
          [
            "Measure the entire box contents.",
            "sizeof the array measures total storage.",
          ],
          ["Measure one item.", "sizeof one element measures its storage."],
          [
            "Divide the two measurements.",
            "The ratio counts elements only when the array object is present.",
          ],
        ],
        "Explain why measuring a pointer label cannot count the items in its separate box.",
      ],
    ),
    ...nativeProjects(P, O, false),
  ];
}
function nativeProjects(P: Program, O: Output, cpp: boolean): TopicSeed[] {
  return [
    unit(
      "project-inventory",
      "Project: stock and order totals",
      "Projects",
      "Combine structured records, traversal and validation in a small inventory calculation. Keep quantity and price nonnegative, choose numeric units explicitly and consider overflow for larger inputs. Separate calculation from presentation. This project uses in-memory records; persistent storage is a separate requirement.",
      [
        P(
          cpp
            ? "  Item items[2]={{2,5},{3,4}}; int total=0; for(const auto &item:items) total+=item.quantity*item.price; std::cout << total;"
            : '  struct Item items[2]={{2,5},{3,4}}; int total=0; for(int i=0;i<2;++i) total+=items[i].quantity*items[i].price; printf("%d",total);',
          "struct Item { int quantity; int price; };",
        ),
        "22",
        "14",
        "12",
        "10",
      ],
      [
        ["Record", "Fields describing one stock item"],
        ["Validation", "Checking the business constraints before calculation"],
        ["Total", "The sum of each quantity times its unit price"],
      ],
      [
        "Validate the item records",
        "Accumulate each line total",
        "Present the combined order total",
      ],
      [
        "How should a negative quantity be handled?",
        "Reject it according to the stated inventory rules",
        "Silently treat it as a normal purchase",
        "Ignore all quantities",
        "Two at five cost ten and three at four cost twelve; the combined total is twenty-two.",
      ],
      [
        [
          "Write a function validating a quantity and price.",
          "int valid_item(int quantity,int price) { return quantity>=0 && price>=0; }",
          ["Reject negative values", "Test zero and valid positive inputs"],
        ],
        [
          "Write a bounded total function for small valid values.",
          cpp
            ? "int total(const Item *a,int n) { int sum=0; for(int i=0;i<n;++i) sum+=a[i].quantity*a[i].price; return sum; }"
            : "int total(const struct Item *a,int n) { int sum=0; for(int i=0;i<n;++i) sum+=a[i].quantity*a[i].price; return sum; }",
          [
            "State the valid array and small-number preconditions",
            "Keep calculation separate from printing",
          ],
        ],
      ],
      [
        "Check and total a two-line order",
        "An order contains two units at five and three at four.",
        [
          [
            "Validate both order lines.",
            "Business rules reject invalid quantities and prices.",
          ],
          ["Compute ten and twelve.", "Each record supplies one line total."],
          ["Add the line totals.", "The application displays twenty-two."],
        ],
        "Describe the inventory calculation from validation through the final order total.",
      ],
    ),
    unit(
      "project-reports",
      "Project: filter and summarize scores",
      "Projects",
      "A report pipeline accepts records, filters by a rule, accumulates statistics and presents the result. State what happens for empty input and invalid records. Test the boundary as well as ordinary examples. The same calculation can later be connected to checked file input without mixing parsing and business logic.",
      [
        P(
          `  int scores[4]={40,70,80,50}; int passed=0; for(int i=0;i<4;++i) if(scores[i]>=60) ++passed; ${O("passed")}`,
        ),
        "2",
        "4",
        "3",
        "1",
      ],
      [
        ["Filter", "Selects records satisfying a rule"],
        ["Boundary", "The exact value where the rule changes result"],
        ["Summary", "An accumulated result describing selected data"],
      ],
      [
        "Read each validated score",
        "Compare against the pass boundary",
        "Count and present the selected records",
      ],
      [
        "Does a score of 60 pass this rule?",
        "Yes, the comparison includes 60",
        "No, only greater than 60",
        "Only if every score is 60",
        "Seventy and eighty pass; the rule uses >= so sixty would also pass.",
      ],
      [
        [
          "Write a function that counts scores at least 60.",
          "int count_passed(const int *a,int n) { int count=0; for(int i=0;i<n;++i) if(a[i]>=60) ++count; return count; }",
          ["Define valid input preconditions", "Empty input returns zero"],
        ],
        [
          "Add boundary tests for 59, 60 and 61.",
          cpp
            ? "int scores[3]={59,60,61}; std::cout << count_passed(scores,3);"
            : 'int scores[3]={59,60,61}; printf("%d",count_passed(scores,3));',
          ["Include the function definition", "Expect two passing scores"],
        ],
      ],
      [
        "Summarize a class register",
        "Four scores are forty, seventy, eighty and fifty.",
        [
          ["Inspect each score.", "Traversal visits every record."],
          [
            "Keep scores meeting the pass rule.",
            "Filtering applies the inclusive threshold.",
          ],
          ["Report two passing students.", "Counting produces the summary."],
        ],
        "Explain how validation, filtering and counting form a reusable report pipeline.",
      ],
    ),
  ];
}
