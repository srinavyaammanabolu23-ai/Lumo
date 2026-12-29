import { unit } from "./extended";
import type { TopicSeed } from "../course-types";
const J = (body: string, members = "", imports = "") =>
  `${imports}\npublic class Main {\n${members}\n public static void main(String[] args) throws Exception {\n${body}\n }\n}`;
export const javaAdditions: TopicSeed[] = [
  unit(
    "strings",
    "Strings, equality & text processing",
    "Intermediate",
    "Java String values are immutable. equals compares content; == compares reference identity. Methods such as trim and toUpperCase return a result rather than modifying the original string. Use explicit locale rules when text transformations need locale-independent behavior, and distinguish UTF-16 length from visible character count.",
    [
      J('String name="LUMO"; System.out.print(name.equals("LUMO"));'),
      "true",
      "false",
      "LUMO",
      "4",
    ],
    [
      ["Immutable", "The existing string value is not modified"],
      ["equals", "Compares string content"],
      ["Reference identity", "Whether references identify the same object"],
    ],
    ["Store the string", "Compare its content", "Read the boolean result"],
    [
      "Which operation should compare String contents?",
      "equals",
      "Always ==",
      "The array index",
      "The contents are equal, so equals returns true.",
    ],
    [
      [
        "Trim the text and keep the new result.",
        'String clean="  pen  ".trim();',
        ["Store the returned string", "Expect pen"],
      ],
      [
        "Compare two user names by exact content.",
        "boolean same=first.equals(second);",
        ["Define behavior for null first", "Do not compare object identity"],
      ],
    ],
    [
      "Two cards carry the same name",
      "Two separate cards both display LUMO.",
      [
        ["Look at the written names.", "Content equality compares the text."],
        [
          "Notice the cards are separate.",
          "Object identity is a different question.",
        ],
        ["Report matching names.", "equals returns true for equal text."],
      ],
      "Explain content equality versus object identity using two name cards.",
    ],
  ),
  unit(
    "encapsulation",
    "Encapsulation & class invariants",
    "Intermediate",
    "Encapsulation hides implementation details behind a deliberate public interface. Private fields prevent direct outside assignment, while methods validate state changes. Constructors should establish valid state. Access control alone is not input validation; checks still belong in the operations that enforce business rules.",
    [
      J(
        "Wallet w=new Wallet(); w.add(5); System.out.print(w.balance());",
        "static class Wallet { private int value=0; void add(int n){if(n<0) throw new IllegalArgumentException(); value+=n;} int balance(){return value;} }",
      ),
      "5",
      "0",
      "1",
      "10",
    ],
    [
      [
        "Private field",
        "State accessed through the class's controlled interface",
      ],
      ["Invariant", "A rule valid object states must satisfy"],
      ["Constructor", "Establishes initial object state"],
    ],
    [
      "Create a valid wallet",
      "Validate the deposit",
      "Read the controlled state",
    ],
    [
      "Where should a nonnegative deposit rule be checked?",
      "Inside the deposit operation",
      "Only in a label",
      "Only during printing",
      "The validated deposit changes the balance to five.",
    ],
    [
      [
        "Declare a private balance initialized to zero.",
        "private int balance=0;",
        ["Keep representation private", "Initialize state"],
      ],
      [
        "Reject a withdrawal larger than the balance.",
        "void withdraw(int n) { if(n<0 || n>balance) throw new IllegalArgumentException(); balance-=n; }",
        [
          "Check both business constraints",
          "Do not change state after invalid input",
        ],
      ],
    ],
    [
      "A cashier controls changes to a till",
      "Customers request a deposit rather than editing the till directly.",
      [
        [
          "Keep the till behind the counter.",
          "Private representation limits direct access.",
        ],
        ["Check each deposit request.", "A method enforces the state rule."],
        ["Report the new balance.", "An accessor exposes the needed result."],
      ],
      "Explain encapsulation as controlled access that preserves a valid balance.",
    ],
  ),
  unit(
    "inheritance",
    "Inheritance & polymorphic dispatch",
    "Intermediate",
    "Inheritance expresses an is-a relationship. Overridden instance methods are selected using the actual object's type. The @Override annotation catches signature mistakes. Prefer composition when a contained collaborator is a better model than a subtype; inheritance should preserve the base contract.",
    [
      J(
        "Plan p=new Premium(); System.out.print(p.price());",
        "static class Plan { int price(){return 5;} } static class Premium extends Plan { @Override int price(){return 9;} }",
      ),
      "9",
      "5",
      "14",
      "0",
    ],
    [
      ["Subtype", "A type usable through a compatible base contract"],
      ["Override", "A subtype's implementation of an inherited operation"],
      ["Dispatch", "Selection of behavior using the actual object type"],
    ],
    [
      "Create the premium object",
      "Refer through the plan type",
      "Invoke its overridden price",
    ],
    [
      "Which implementation runs for p.price here?",
      "Premium.price",
      "Always Plan.price",
      "Both prices are added",
      "The object is Premium, so its overridden price returns nine.",
    ],
    [
      [
        "Override a description method.",
        'static class Base { String description(){return "base";} }\nstatic class Child extends Base { @Override String description(){return "child";} }',
        ["Match the signature", "Preserve the base contract"],
      ],
      [
        "Use composition for a service's formatter.",
        "class Service { private final Formatter formatter; Service(Formatter f){formatter=f;} }",
        [
          "Define Formatter separately",
          "A service has a formatter rather than being one",
        ],
      ],
    ],
    [
      "A shared price desk handles different plans",
      "The desk receives a premium plan through a common plan contract.",
      [
        ["Use the common contract.", "The base type describes the operation."],
        [
          "Supply a premium object.",
          "The actual subtype supplies its behavior.",
        ],
        ["Ask for the price.", "Dispatch selects the premium override."],
      ],
      "Explain polymorphism using one desk and different valid pricing plans.",
    ],
  ),
  unit(
    "interfaces",
    "Interfaces & dependency contracts",
    "Intermediate",
    "An interface names behavior that implementations provide. Code can depend on that contract rather than a concrete class. This supports substitutable implementations and isolated tests. Default methods supply shared behavior but do not remove the need to maintain a consistent contract.",
    [
      J(
        "Printer p=new ShortPrinter(); System.out.print(p.format(7));",
        'interface Printer { String format(int n); } static class ShortPrinter implements Printer { public String format(int n){return "Score: "+n;} }',
      ),
      "Score: 7",
      "7",
      "Printer",
      "Nothing",
    ],
    [
      ["Interface", "A contract describing supported behavior"],
      ["Implementation", "A type supplying the contract's operations"],
      ["Dependency", "A collaborator a component relies on"],
    ],
    [
      "Define the format contract",
      "Supply a concrete formatter",
      "Call through the interface",
    ],
    [
      "Why depend on the interface?",
      "Compatible implementations can be substituted",
      "It removes all implementations",
      "It automatically saves data",
      "The selected implementation formats the score as Score: 7.",
    ],
    [
      [
        "Define a price lookup contract.",
        "interface PriceLookup { int price(String product); }",
        [
          "Describe the required behavior",
          "Document absence and error behavior",
        ],
      ],
      [
        "Provide a fixed test implementation.",
        "class FixedLookup implements PriceLookup { public int price(String product){return 5;} }",
        ["Match the public interface method", "Use it as a test collaborator"],
      ],
    ],
    [
      "Different machines satisfy one output contract",
      "A desk needs a formatter but can use several models of formatter.",
      [
        [
          "Describe the required operation.",
          "An interface states the contract.",
        ],
        [
          "Plug in a compatible formatter.",
          "A class implements that contract.",
        ],
        [
          "Ask for the formatted score.",
          "The caller relies on behavior rather than a concrete class.",
        ],
      ],
      "Explain an interface using replaceable machines with the same contract.",
    ],
  ),
  unit(
    "generics",
    "Generics & type-safe APIs",
    "Advanced",
    "Generics parameterize classes and methods by types. They catch many incorrect assignments at compile time and reduce casts. Generic type parameters use reference types, with wrapper types for primitive values. Wildcards express producer/consumer relationships; erasure means generic type arguments are not always available at runtime.",
    [
      J(
        "Box<Integer> box=new Box<>(7); System.out.print(box.value());",
        "static class Box<T> { private final T value; Box(T v){value=v;} T value(){return value;} }",
      ),
      "7",
      "Integer",
      "0",
      "Nothing",
    ],
    [
      ["Type parameter", "A placeholder for a supplied reference type"],
      ["Generic class", "A class parameterized by a type"],
      ["Type safety", "Compile-time checks of compatible uses"],
    ],
    [
      "Choose Integer as the type",
      "Store a compatible value",
      "Read the typed result",
    ],
    [
      "Can Box<Integer> normally accept a String constructor value?",
      "No, the types are incompatible",
      "Yes, generics ignore types",
      "Only if it is named value",
      "The typed box stores seven and returns an Integer without an unchecked cast.",
    ],
    [
      [
        "Define a generic identity method.",
        "static <T> T identity(T value) { return value; }",
        ["Declare the type parameter", "Return the same typed value"],
      ],
      [
        "Declare a list of String values.",
        "java.util.List<String> names=new java.util.ArrayList<>();",
        ["Use typed elements", "Do not use a raw list"],
      ],
    ],
    [
      "Label a storage box with its accepted contents",
      "A box is labelled for integer values.",
      [
        ["Choose the label.", "The type argument specifies the expected type."],
        [
          "Insert a compatible item.",
          "Compile-time checks reject incompatible uses.",
        ],
        [
          "Read it with the same type.",
          "The generic API avoids an unsafe cast.",
        ],
      ],
      "Explain a generic type as a reusable container with an explicit content contract.",
    ],
  ),
  unit(
    "collections",
    "Lists, sets & maps",
    "Intermediate",
    "Collections offer different data models: lists preserve sequence positions, sets enforce uniqueness, and maps associate keys with values. Select by the required behavior rather than using one structure for every task. Hash-based sets and maps rely on compatible equals/hashCode implementations for custom keys.",
    [
      J(
        "Set<Integer> ids=new HashSet<>(List.of(3,3,7)); System.out.print(ids.size());",
        "",
        "import java.util.*;",
      ),
      "2",
      "3",
      "7",
      "1",
    ],
    [
      ["List", "An ordered sequence that can include duplicates"],
      ["Set", "A collection of unique elements"],
      ["Map", "A collection associating keys with values"],
    ],
    [
      "Read the supplied identifiers",
      "Keep each unique identifier",
      "Count the resulting set",
    ],
    [
      "Which structure fits product-to-stock lookup?",
      "A map",
      "Only an integer",
      "A set with no associated quantities",
      "The set removes the repeated three and contains two unique values.",
    ],
    [
      [
        "Create a product-to-stock map.",
        'Map<String,Integer> stock=new HashMap<>(); stock.put("pen",3);',
        ["Import util types", "Keep keys and values typed"],
      ],
      [
        "Keep repeated values in their original order.",
        "List<Integer> values=new ArrayList<>(List.of(3,3,7));",
        ["Use a list", "Duplicates remain available"],
      ],
    ],
    [
      "A register keeps unique student IDs",
      "The supplied register contains three, three and seven.",
      [
        ["Read each identifier.", "The input can contain duplicates."],
        ["Retain each identifier once.", "A set enforces uniqueness."],
        ["Count two identifiers.", "The resulting size is two."],
      ],
      "Compare a sequence, a unique register and a keyed stock register.",
    ],
  ),
  unit(
    "equals-hashcode",
    "Object equality & hashing",
    "Advanced",
    "equals defines logical equality and hashCode must agree for equal objects. Hash collections use both contracts. Avoid mutating fields used for equality while an object is stored as a hash key. Records supply value-oriented equals/hashCode for their components, but mutable components still need care.",
    [
      J(
        "Key first=new Key(7); Key second=new Key(7); System.out.print(first.equals(second));",
        "record Key(int id) {}",
      ),
      "true",
      "false",
      "7",
      "Nothing",
    ],
    [
      ["Logical equality", "Whether objects represent the same defined value"],
      ["Hash code", "A value used to help locate entries in hash collections"],
      [
        "Stable key",
        "A key whose equality-relevant state stays unchanged during lookup",
      ],
    ],
    [
      "Construct two equal keys",
      "Compare their logical values",
      "Observe equality despite separate objects",
    ],
    [
      "Must equal objects have equal hash codes?",
      "Yes, according to the hashCode contract",
      "No, never",
      "Only if they share a name",
      "The records have equal id components, so their value equality is true.",
    ],
    [
      [
        "Define an immutable record key.",
        "record ProductKey(String code) {}",
        ["Use a stable code", "Consider null policy"],
      ],
      [
        "Use record keys in a set without duplicated equal IDs.",
        "var ids=new java.util.HashSet<Key>(); ids.add(new Key(7)); ids.add(new Key(7));",
        ["Include the Key record", "Expect one equal logical key"],
      ],
    ],
    [
      "Two membership cards identify the same member",
      "Two printed cards both identify member seven.",
      [
        [
          "Define identity by member ID.",
          "Logical equality uses the chosen value fields.",
        ],
        [
          "Use compatible indexing labels.",
          "Equal keys must have equal hash codes.",
        ],
        [
          "Look up the same membership.",
          "Separate cards can represent one logical key.",
        ],
      ],
      "Explain object identity, logical equality and compatible hashing with membership cards.",
    ],
  ),
  unit(
    "streams-lambdas",
    "Lambdas & stream pipelines",
    "Advanced",
    "A lambda supplies behavior to a functional interface. Stream operations build a data-processing pipeline; a terminal operation triggers processing. Prefer non-interfering operations without hidden mutable state. Streams are not automatically faster, and parallel pipelines require additional correctness reasoning.",
    [
      J(
        "int total=List.of(2,5,8).stream().filter(n->n>=5).mapToInt(n->n).sum(); System.out.print(total);",
        "",
        "import java.util.List;",
      ),
      "13",
      "15",
      "2",
      "8",
    ],
    [
      ["Predicate", "A boolean rule selecting elements"],
      ["Intermediate operation", "A step composing the pipeline"],
      ["Terminal operation", "A step that produces a result or effect"],
    ],
    [
      "Filter values below five",
      "Map to an integer stream",
      "Sum the retained values",
    ],
    [
      "Which operation triggers this pipeline?",
      "sum",
      "The variable name",
      "filter by itself",
      "Five and eight pass the filter, so the terminal sum is thirteen.",
    ],
    [
      [
        "Count values at least 60.",
        "long count=scores.stream().filter(n->n>=60).count();",
        [
          "Use an inclusive threshold",
          "Avoid mutating scores during processing",
        ],
      ],
      [
        "Transform names to uppercase and collect results.",
        "var upper=names.stream().map(s->s.toUpperCase(java.util.Locale.ROOT)).toList();",
        ["Use explicit locale rules", "Collect the returned results"],
      ],
    ],
    [
      "Sort eligible orders through a processing line",
      "Values two, five and eight enter a report pipeline.",
      [
        ["Keep only eligible values.", "The predicate selects five and eight."],
        [
          "Prepare them for arithmetic.",
          "Mapping creates the intended numeric representation.",
        ],
        ["Produce the final total.", "A terminal operation yields thirteen."],
      ],
      "Explain intermediate and terminal operations using a processing line.",
    ],
  ),
  unit(
    "file-resources",
    "Files & try-with-resources",
    "Intermediate",
    "File operations can fail and should use explicit encoding and appropriate paths. try-with-resources closes AutoCloseable resources even when work fails. Separate parsing errors from file-access errors. Do not treat a path supplied by an untrusted caller as automatically safe to open.",
    [
      J(
        'try(var reader=new java.io.StringReader("7")) { System.out.print((char)reader.read()); }',
      ),
      "7",
      "55",
      "0",
      "Nothing",
    ],
    [
      ["Resource", "An object requiring cleanup after use"],
      [
        "try-with-resources",
        "A statement that closes managed resources automatically",
      ],
      ["Encoding", "The mapping between stored bytes and text characters"],
    ],
    [
      "Open the managed reader",
      "Read its character",
      "Close it when the block exits",
    ],
    [
      "Does cleanup still run after an exception in the block?",
      "Yes, managed resources are closed",
      "No, never",
      "Only if every file is empty",
      "The read character is seven and the reader is closed when the block exits.",
    ],
    [
      [
        "Read UTF-8 text from a trusted report path.",
        'String text=java.nio.file.Files.readString(java.nio.file.Path.of("report.txt"),java.nio.charset.StandardCharsets.UTF_8);',
        ["Handle IOException", "Use the intended encoding"],
      ],
      [
        "Read one line with an automatically closed reader.",
        'try(var reader=java.nio.file.Files.newBufferedReader(java.nio.file.Path.of("report.txt"))) { String line=reader.readLine(); }',
        ["Handle an empty file", "Resource closes on every exit"],
      ],
    ],
    [
      "Borrow and return a report folder",
      "A worker opens a report, reads it and returns the borrowed folder.",
      [
        ["Acquire the folder.", "A resource has a managed lifetime."],
        [
          "Read its data.",
          "Work can succeed or fail independently of cleanup.",
        ],
        [
          "Return it on departure.",
          "try-with-resources closes it even during failure.",
        ],
      ],
      "Explain automatic cleanup without assuming file access always succeeds.",
    ],
  ),
  unit(
    "packages-modules",
    "Packages, modules & build structure",
    "Advanced",
    "Packages organize names and access boundaries. Imports allow convenient type names without copying code. Java modules declare exported packages and required modules. A build tool coordinates compilation, dependencies and tests; source layout and dependency versions are part of a reproducible project.",
    [J("System.out.print(java.util.List.of(3,7).size());"), "2", "3", "7", "0"],
    [
      ["Package", "A namespace grouping related types"],
      ["Import", "Allows use of a type's simpler name"],
      ["Module", "A unit declaring dependencies and exported packages"],
    ],
    [
      "Identify the library's package",
      "Use the required type",
      "Compile against its available module",
    ],
    [
      "Does importing a type duplicate its implementation?",
      "No, it makes a name available",
      "Yes, always",
      "Only for lists",
      "The qualified List factory builds two elements; its package name identifies the type.",
    ],
    [
      [
        "Declare a class in an app package.",
        "package app;\npublic class Report {}",
        ["Match the source layout", "Save it as Report.java"],
      ],
      [
        "Export a package from a module.",
        "module lumo.app { exports app; }",
        [
          "Save the declaration in module-info.java",
          "Review what the module should expose",
        ],
      ],
    ],
    [
      "Departments publish selected service contracts",
      "An application department uses a library department's published types.",
      [
        ["Group related work by department.", "Packages organize types."],
        [
          "Refer to a published service name.",
          "Imports simplify names rather than copying code.",
        ],
        [
          "Declare the department boundary.",
          "Modules expose selected packages and dependencies.",
        ],
      ],
      "Explain packages, imports and module boundaries with cooperating departments.",
    ],
  ),
  unit(
    "concurrency",
    "Threads, tasks & shared state",
    "Advanced",
    "Concurrent tasks may run in an order you did not predict. Use futures to obtain completed results and appropriate synchronization for shared mutable state. Atomic variables solve selected atomic-update needs, not every multi-step invariant. Manage executors' lifetimes and propagate task failures rather than silently discarding them.",
    [
      J(
        "var total=new java.util.concurrent.atomic.AtomicInteger(0); Thread t=new Thread(()->total.addAndGet(7)); t.start(); t.join(); System.out.print(total.get());",
      ),
      "7",
      "0",
      "1",
      "Nothing",
    ],
    [
      ["Task", "A unit of work that may run concurrently"],
      ["Join", "Waits for a thread to finish"],
      ["Atomic update", "An indivisible update for the supported operation"],
    ],
    [
      "Start the worker",
      "Wait for its completed update",
      "Read the resulting total",
    ],
    [
      "Is a plain read-modify-write increment always safe between threads?",
      "No, use suitable synchronization",
      "Yes, integers guarantee it",
      "Only with a shorter name",
      "After joining, the completed atomic update is visible and the total is seven.",
    ],
    [
      [
        "Create an atomic counter and increment it.",
        "var counter=new java.util.concurrent.atomic.AtomicInteger(); counter.incrementAndGet();",
        [
          "Use an atomic operation",
          "Do not replace it with an unsynchronized compound update",
        ],
      ],
      [
        "Run a task with CompletableFuture and obtain its result.",
        "int result=java.util.concurrent.CompletableFuture.supplyAsync(()->3+4).join();",
        ["Handle exceptional completion in a real caller", "Expect seven"],
      ],
    ],
    [
      "Wait for a worker's total before reporting it",
      "A colleague adds seven to a shared report count.",
      [
        [
          "Start the colleague's work.",
          "Another execution flow performs the task.",
        ],
        [
          "Use an appropriate update contract.",
          "An atomic update avoids a lost increment for this operation.",
        ],
        [
          "Wait before publishing the result.",
          "Completion synchronization establishes a usable result.",
        ],
      ],
      "Explain task completion and protected shared updates using a report count.",
    ],
  ),
  unit(
    "testing-debugging",
    "Testing, assertions & debugging",
    "Advanced",
    "Tests compare observed behavior with stated requirements. Cover boundary, invalid and ordinary inputs, and keep tests independent of incidental implementation details. Java assertions may be disabled and are not a substitute for validating user input. Debuggers help inspect execution, but a passing example is not evidence that every input works.",
    [
      J(
        "boolean passed=doubleValue(3)==6; System.out.print(passed);",
        "static int doubleValue(int n){return n*2;}",
      ),
      "true",
      "false",
      "6",
      "3",
    ],
    [
      ["Expected result", "The outcome required by the behavior contract"],
      ["Boundary case", "An input where a rule changes result"],
      ["Regression test", "A check preserving previously required behavior"],
    ],
    [
      "Choose a meaningful input",
      "Execute the behavior",
      "Compare with the expected result",
    ],
    [
      "What should a test verify?",
      "The required observable behavior",
      "Only a private variable name",
      "Only the filename",
      "The computation returns six, so the stated check succeeds.",
    ],
    [
      [
        "Add explicit checks for a pass-score boundary.",
        "if(isPassing(59) || !isPassing(60)) throw new AssertionError();",
        ["Define isPassing as score>=60", "Cover both sides of the boundary"],
      ],
      [
        "Test an invalid quantity is rejected.",
        "try { checkQuantity(-1); throw new AssertionError(); } catch(IllegalArgumentException expected) { }",
        [
          "The operation must validate quantity",
          "Do not swallow unrelated exceptions",
        ],
      ],
    ],
    [
      "Compare a product with its acceptance checklist",
      "A double-value function is expected to turn three into six.",
      [
        ["Write the required result.", "The test starts from a contract."],
        ["Run the function.", "The observed result comes from execution."],
        ["Compare expected and actual.", "A meaningful test checks behavior."],
      ],
      "Explain why one ordinary test also needs boundary and failure cases.",
    ],
  ),
  unit(
    "dates",
    "Dates, time & immutability",
    "Intermediate",
    "java.time distinguishes dates, local times and instants. A LocalDate has no time zone, while an Instant describes a position on the timeline. Date objects are immutable; arithmetic returns a new value. Choose explicit zone and clock assumptions instead of mixing local display time with stored event timestamps.",
    [
      J(
        "var date=java.time.LocalDate.of(2026,10,5); System.out.print(date.plusDays(1).getDayOfMonth());",
      ),
      "6",
      "5",
      "10",
      "1",
    ],
    [
      ["LocalDate", "A calendar date without a time zone"],
      ["Instant", "A point on the time line"],
      ["Immutable result", "A new value returned by a date transformation"],
    ],
    [
      "Construct the stated date",
      "Produce a date one day later",
      "Read its day of month",
    ],
    [
      "Does plusDays mutate the original LocalDate?",
      "No, it returns a new date",
      "Yes, always",
      "Only in October",
      "One day after October five has day-of-month six; the original date stays unchanged.",
    ],
    [
      [
        "Create the first day of January 2027.",
        "var date=java.time.LocalDate.of(2027,1,1);",
        [
          "Use calendar values explicitly",
          "Do not invent a time zone for LocalDate",
        ],
      ],
      [
        "Parse an ISO date string.",
        'var date=java.time.LocalDate.parse("2026-10-05");',
        ["Handle invalid date text", "Use a documented format"],
      ],
    ],
    [
      "Move a calendar appointment to a new date",
      "An appointment starts on October five.",
      [
        ["Keep the original date card.", "The original date is immutable."],
        ["Make a card one day later.", "Date arithmetic returns a new value."],
        ["Read the new day.", "The new day-of-month is six."],
      ],
      "Explain a calendar date versus a timestamp and why date arithmetic returns a new value.",
    ],
  ),
  unit(
    "records-enums",
    "Records, enums & pattern-oriented models",
    "Advanced",
    "Records compactly model data with components and generated value-oriented operations. Enums name a finite set of alternatives. Choose a model that makes valid states clear rather than relying on unrelated magic numbers. Records do not make mutable component objects deeply immutable.",
    [
      J(
        "Order o=new Order(State.READY,3); System.out.print(o.quantity());",
        "enum State { PENDING, READY }\nrecord Order(State state,int quantity) {}",
      ),
      "3",
      "READY",
      "0",
      "1",
    ],
    [
      ["Record", "A data carrier defined by named components"],
      ["Enum", "A type naming a finite set of alternatives"],
      ["Component", "One named part of the record's state"],
    ],
    [
      "Choose a named order state",
      "Build the order record",
      "Read its quantity component",
    ],
    [
      "Is a mutable list component automatically deeply immutable?",
      "No, its own mutability still matters",
      "Yes, records freeze all objects",
      "Only when empty",
      "The record groups READY with quantity three; its quantity accessor returns three.",
    ],
    [
      [
        "Define named delivery states.",
        "enum Delivery { QUEUED, SENT, RECEIVED }",
        ["Use meaningful alternatives", "Avoid magic numeric state codes"],
      ],
      [
        "Define a product record.",
        "record Product(String code,int price) {}",
        [
          "Document validation rules",
          "Review the mutability of component types",
        ],
      ],
    ],
    [
      "One order card holds a named state and quantity",
      "A card records READY and quantity three.",
      [
        ["Use a named state.", "An enum expresses valid alternatives."],
        ["Group the order details.", "A record carries related components."],
        [
          "Read the quantity.",
          "The generated accessor exposes that component.",
        ],
      ],
      "Explain records and enums using the structured order card.",
    ],
  ),
  ...javaProjects(),
];
function javaProjects(): TopicSeed[] {
  return [
    unit(
      "project-orders",
      "Project: validated order service",
      "Projects",
      "Build a small order calculation using a record, validated inputs and a method with one clear responsibility. Use integer minor units for this small money example and state overflow limits. Separate a calculation from user interaction and persistence. Test invalid quantities and known totals before adding more features.",
      [
        J(
          "System.out.print(total(new Order(3,5)));",
          "record Order(int quantity,int unitPrice) {}\nstatic int total(Order o){if(o.quantity()<0 || o.unitPrice()<0) throw new IllegalArgumentException(); return Math.multiplyExact(o.quantity(),o.unitPrice());}",
        ),
        "15",
        "8",
        "3",
        "5",
      ],
      [
        ["Domain rule", "A requirement of the modeled order"],
        ["Validation", "Checking the rule before computing a result"],
        ["Checked arithmetic", "An operation that reports integer overflow"],
      ],
      [
        "Build the order value",
        "Validate quantities and calculate safely",
        "Return the line total",
      ],
      [
        "Where should negative quantities be rejected?",
        "At the order calculation boundary",
        "Only while printing",
        "Never",
        "The valid order contains three units at five each and returns fifteen.",
      ],
      [
        [
          "Add an explicit quantity validation method.",
          'static void checkQuantity(int n){if(n<0) throw new IllegalArgumentException("quantity");}',
          ["Cover negative and zero input", "Document the accepted range"],
        ],
        [
          "Sum checked line totals.",
          "int sum=0; for(Order o:orders) sum=Math.addExact(sum,total(o));",
          ["Reuse total", "Report arithmetic overflow rather than ignoring it"],
        ],
      ],
      [
        "A cashier validates an order before charging",
        "Three units each cost five minor units.",
        [
          ["Check the quantities.", "Validation enforces the domain rules."],
          ["Multiply safely.", "Checked arithmetic can detect overflow."],
          [
            "Return fifteen.",
            "Calculation remains separate from presentation.",
          ],
        ],
        "Explain the service's rules and how its calculation should be tested.",
      ],
    ),
    unit(
      "project-report",
      "Project: score analytics report",
      "Projects",
      "Combine typed collections, filtering and aggregation in a report. Define the pass boundary and reject scores outside the permitted range. Keep loading data separate from analytics so tests can supply in-memory records. Handle empty input explicitly instead of dividing by zero for an average.",
      [
        J(
          "long passed=List.of(40,60,80).stream().filter(n->n>=60).count(); System.out.print(passed);",
          "",
          "import java.util.List;",
        ),
        "2",
        "3",
        "1",
        "0",
      ],
      [
        ["Filter", "Selects scores meeting a stated rule"],
        ["Aggregation", "Combines selected values into a summary"],
        ["Empty case", "The defined outcome when no records are available"],
      ],
      [
        "Validate and load the scores",
        "Apply the pass rule",
        "Report the selected count",
      ],
      [
        "Should score 60 pass this report?",
        "Yes, the threshold is inclusive",
        "No, only scores above 60",
        "Only for the first record",
        "Sixty and eighty meet the stated rule, giving two passing records.",
      ],
      [
        [
          "Count passing scores in a reusable method.",
          "static long passing(java.util.List<Integer> scores){return scores.stream().filter(n->n>=60).count();}",
          ["Define validated-input expectations", "Empty input returns zero"],
        ],
        [
          "Compute an optional average without dividing by zero.",
          "var average=scores.stream().mapToInt(n->n).average();",
          [
            "Handle OptionalDouble.empty",
            "Validate score range before reporting",
          ],
        ],
      ],
      [
        "Prepare a class performance summary",
        "A class has scores forty, sixty and eighty.",
        [
          ["Check the source records.", "Only valid scores enter analytics."],
          [
            "Apply the inclusive pass rule.",
            "Two records satisfy the predicate.",
          ],
          ["Publish the count.", "Aggregation produces a useful report."],
        ],
        "Describe the report's input rules, boundary and empty-input behavior.",
      ],
    ),
  ];
}
