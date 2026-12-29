import { unit } from "./extended";
import type { TopicSeed } from "../course-types";
export const pythonAdditions: TopicSeed[] = [
  unit(
    "generators",
    "Iterators, generators & lazy work",
    "Advanced",
    "An iterator supplies values one at a time; a generator function produces an iterator using yield. Execution resumes between yields rather than eagerly building every result. Iterators can be exhausted, so do not assume a second traversal repeats the data. Lazy processing can reduce memory use while keeping resource lifetimes explicit.",
    [
      "def scores():\n    yield 3\n    yield 4\nprint(sum(scores()))",
      "7",
      "3",
      "4",
      "None",
    ],
    [
      ["Iterator", "An object supplying successive values"],
      ["yield", "Produces a value while retaining generator execution state"],
      ["Exhaustion", "The point when an iterator has no more values"],
    ],
    [
      "Create the generator iterator",
      "Consume its yielded values",
      "Sum the consumed sequence",
    ],
    [
      "Does consuming one iterator guarantee it can be traversed again from the start?",
      "No, create a new iterator when needed",
      "Yes, all iterators reset automatically",
      "Only when named scores",
      "The new generator yields three and four, producing sum seven.",
    ],
    [
      [
        "Yield squares for values zero through two.",
        "def squares():\n    for n in range(3):\n        yield n * n",
        ["Produce values lazily", "Expect zero, one and four"],
      ],
      [
        "Create a new iterator for a second traversal.",
        "first = list(scores())\nsecond = list(scores())",
        ["Call the factory again", "Do not reuse an exhausted iterator"],
      ],
    ],
    [
      "A dispenser gives one ticket at a time",
      "A ticket dispenser provides values three and four as requested.",
      [
        ["Prepare the dispenser.", "Calling a generator creates its iterator."],
        ["Request each ticket.", "yield pauses and resumes the sequence."],
        [
          "Stop when no tickets remain.",
          "The iterator is exhausted after its values are consumed.",
        ],
      ],
      "Explain lazy iteration and exhaustion using the ticket dispenser.",
    ],
  ),
  unit(
    "decorators",
    "Decorators & reusable function behavior",
    "Advanced",
    "A decorator receives a function and returns the callable that replaces it. Wrappers can add reusable behavior around a call while preserving its contract. functools.wraps retains useful metadata. Forward arguments and return values deliberately; avoid wrappers that silently change failure behavior or retain sensitive data.",
    [
      "from functools import wraps\ndef doubled_result(function):\n    @wraps(function)\n    def wrapped(*args, **kwargs):\n        return function(*args, **kwargs) * 2\n    return wrapped\n@doubled_result\ndef value():\n    return 3\nprint(value())",
      "6",
      "3",
      "2",
      "None",
    ],
    [
      ["Decorator", "A function transforming a callable into its replacement"],
      ["Wrapper", "A callable adding behavior around another callable"],
      ["Metadata", "Useful identifying information such as a function's name"],
    ],
    [
      "Create the original callable",
      "Replace it through the decorator",
      "Call the wrapped behavior",
    ],
    [
      "Should a generic wrapper forward supplied arguments?",
      "Yes, according to the wrapped contract",
      "No, all functions take none",
      "Only when it prints",
      "The original result three is doubled by the wrapper and becomes six.",
    ],
    [
      [
        "Write a pass-through decorator preserving metadata.",
        "from functools import wraps\ndef keep(function):\n    @wraps(function)\n    def wrapped(*args, **kwargs):\n        return function(*args, **kwargs)\n    return wrapped",
        ["Forward arguments", "Return the original result"],
      ],
      [
        "Apply the pass-through decorator to an addition function.",
        "@keep\ndef add(a, b):\n    return a + b",
        ["Include keep", "add(3,4) still returns seven"],
      ],
    ],
    [
      "Wrap a service desk with an extra processing step",
      "A desk produces three and a wrapper doubles its result.",
      [
        ["Keep the original operation.", "The decorator receives a callable."],
        [
          "Add a surrounding operation.",
          "The wrapper applies the extra behavior.",
        ],
        [
          "Preserve the promised call contract.",
          "Arguments, results and metadata need deliberate handling.",
        ],
      ],
      "Explain a decorator as a reusable wrapper rather than a second unrelated function.",
    ],
  ),
  unit(
    "context-managers",
    "Context managers & guaranteed cleanup",
    "Advanced",
    "A context manager defines entry and exit behavior for a with block. It supports cleanup during normal completion and exceptions. File objects are context managers, and contextlib helps define custom ones. Do not suppress an exception accidentally by returning a truthy exit result unless that recovery is intentional.",
    [
      'from io import StringIO\nwith StringIO("7") as source:\n    text = source.read()\nprint(text)',
      "7",
      "True",
      "None",
      "0",
    ],
    [
      ["Context manager", "An object defining block entry and exit behavior"],
      ["with", "A statement managing that resource scope"],
      ["Cleanup", "Releasing owned resources on block exit"],
    ],
    [
      "Enter the managed resource scope",
      "Read the available text",
      "Leave the scope and release the resource",
    ],
    [
      "Does a with-managed resource normally receive exit handling after an exception?",
      "Yes, exit handling runs on block departure",
      "No, only on success",
      "Only for empty files",
      "The text is seven; the StringIO resource is closed when the with block ends.",
    ],
    [
      [
        "Read a trusted UTF-8 report file with cleanup.",
        'with open("report.txt", encoding="utf-8") as source:\n    text = source.read()',
        ["Handle file access failure", "Cleanup belongs to the scope"],
      ],
      [
        "Check that a StringIO is closed after its block.",
        'from io import StringIO\nwith StringIO("Hi") as source:\n    text = source.read()\nprint(source.closed)',
        ["Inspect lifecycle after exit", "Expect True"],
      ],
    ],
    [
      "Borrow a folder for one bounded task",
      "A worker reads a folder then returns it even if the reading task fails.",
      [
        ["Acquire the folder.", "Entering a context supplies the resource."],
        [
          "Work within the allowed scope.",
          "The with block defines its managed use.",
        ],
        [
          "Return it when leaving.",
          "Exit handling runs on success and failure.",
        ],
      ],
      "Explain context-managed cleanup using the borrowed folder.",
    ],
  ),
  unit(
    "type-hints",
    "Type hints & interface contracts",
    "Intermediate",
    "Type annotations describe expected values for readers and static analysis. Ordinary Python execution does not enforce most annotations automatically. Use explicit runtime validation at input boundaries and a suitable type checker for static consistency. Protocols and generics can describe reusable interfaces without tying callers to one concrete implementation.",
    [
      "def twice(value: int) -> int:\n    return value * 2\nprint(twice(3))",
      "6",
      "3",
      "int",
      "None",
    ],
    [
      ["Annotation", "A declared expectation about a value's type"],
      [
        "Static check",
        "Analysis of type consistency without ordinary execution",
      ],
      ["Runtime validation", "An explicit check of actual input while running"],
    ],
    [
      "Declare the expected interface",
      "Supply a compatible argument",
      "Calculate the returned result",
    ],
    [
      "Do annotations alone validate untrusted input at runtime?",
      "No, explicit runtime validation is separate",
      "Yes, every annotation raises on mismatch",
      "Only for integers",
      "The annotated function doubles three to six; annotation and runtime checks serve different roles.",
    ],
    [
      [
        "Annotate an empty-capable numeric total.",
        "def total(values: list[int]) -> int:\n    return sum(values)",
        [
          "State element and return expectations",
          "Use a static checker separately",
        ],
      ],
      [
        "Reject an invalid input at runtime.",
        'def quantity(value):\n    if not isinstance(value, int) or isinstance(value, bool) or value < 0:\n        raise ValueError("quantity")\n    return value',
        [
          "Reject boolean values if the domain requires ordinary integers",
          "Validate before use",
        ],
      ],
    ],
    [
      "A form specification is separate from checking a submitted form",
      "The specification says quantity should be an integer.",
      [
        [
          "Describe the expected field.",
          "The annotation communicates the interface.",
        ],
        [
          "Review consistency before running.",
          "Static tooling can flag incompatible uses.",
        ],
        [
          "Inspect the actual submitted value.",
          "Runtime validation protects the live boundary.",
        ],
      ],
      "Explain type expectations versus runtime validation using a form specification.",
    ],
  ),
  unit(
    "dataclasses",
    "Dataclasses & structured values",
    "Intermediate",
    "A dataclass generates selected methods from annotated fields, reducing routine value-model code. frozen restricts reassignment through the generated object behavior, but does not deeply freeze mutable field contents. Validate business rules rather than assuming annotations enforce them. Use default_factory for independently owned mutable defaults.",
    [
      "from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Item:\n    quantity: int\n    price: int\nitem = Item(3, 5)\nprint(item.quantity * item.price)",
      "15",
      "8",
      "3",
      "5",
    ],
    [
      ["Dataclass", "A class with generated value-model operations"],
      ["Field", "One named component of the model"],
      ["default_factory", "Creates a fresh default value for each instance"],
    ],
    [
      "Define the structured fields",
      "Construct the item value",
      "Calculate from its related fields",
    ],
    [
      "Does frozen make a nested list deeply immutable?",
      "No, the list's own mutability still matters",
      "Yes, all descendants are frozen",
      "Only when empty",
      "The item groups quantity three and price five, producing total fifteen.",
    ],
    [
      [
        "Define a product value with a code and price.",
        "@dataclass(frozen=True)\nclass Product:\n    code: str\n    price: int",
        ["Import dataclass", "Validate the business range separately"],
      ],
      [
        "Give each instance its own notes list.",
        "from dataclasses import field\n@dataclass\nclass Notebook:\n    notes: list[str] = field(default_factory=list)",
        [
          "Use a factory for mutable defaults",
          "Different notebooks do not share one default list",
        ],
      ],
    ],
    [
      "Keep related order details on one card",
      "One card records quantity three and price five.",
      [
        ["Name the card fields.", "Dataclass fields define the value model."],
        [
          "Create the card instance.",
          "Generated initialization supplies the fields.",
        ],
        [
          "Use the card's related values.",
          "The model supports a clear line-total calculation.",
        ],
      ],
      "Explain generated value-model behavior and its validation limits.",
    ],
  ),
  unit(
    "advanced-classes",
    "Inheritance, properties & composition",
    "Advanced",
    "A subclass can provide behavior through a base contract, while composition gives an object collaborating components. Properties can expose controlled attribute access and validation. Class methods receive the class and can provide alternative constructors. Prefer a model preserving invariants rather than exposing every internal field for arbitrary editing.",
    [
      'class Wallet:\n    def __init__(self):\n        self._balance = 0\n    @property\n    def balance(self):\n        return self._balance\n    def deposit(self, amount):\n        if amount < 0:\n            raise ValueError("amount")\n        self._balance += amount\nwallet = Wallet()\nwallet.deposit(7)\nprint(wallet.balance)',
      "7",
      "0",
      "None",
      "1",
    ],
    [
      [
        "Property",
        "Controlled behavior exposed through attribute-style access",
      ],
      ["Composition", "An object using contained collaborators"],
      ["Invariant", "A rule valid object state must preserve"],
    ],
    [
      "Initialize valid wallet state",
      "Validate and apply the deposit",
      "Read through the property",
    ],
    [
      "Does a leading underscore automatically enforce private access?",
      "No, it is a convention rather than absolute access control",
      "Yes, all outside access is impossible",
      "Only after construction",
      "The controlled deposit updates the balance to seven; the public property reads it.",
    ],
    [
      [
        "Provide a validated property setter.",
        '@balance.setter\ndef balance(self, value):\n    if value < 0:\n        raise ValueError("balance")\n    self._balance = value',
        ["Place it in the matching class", "Maintain the same balance rule"],
      ],
      [
        "Use composition for a formatter dependency.",
        "class Report:\n    def __init__(self, formatter):\n        self.formatter = formatter",
        [
          "Define the collaborator's required behavior",
          "Do not invent an is-a relationship for mere reuse",
        ],
      ],
    ],
    [
      "A cashier controls changes to a till",
      "The till starts at zero and accepts a deposit of seven.",
      [
        [
          "Set valid starting state.",
          "Initialization establishes the invariant.",
        ],
        [
          "Check the requested change.",
          "The method enforces the balance rule.",
        ],
        [
          "Read the current balance.",
          "A property provides controlled attribute access.",
        ],
      ],
      "Explain properties, invariants and composition using a cashier and their tools.",
    ],
  ),
  unit(
    "testing",
    "unittest, fixtures & boundary checks",
    "Advanced",
    "A test describes required behavior using controlled inputs and explicit expectations. unittest provides case organization, setup and assertion methods. Test normal, boundary and invalid inputs, and clean up fixture state. A successful test run supports its checked behaviors, not an unlimited correctness claim.",
    [
      "import unittest\nclass Checks(unittest.TestCase):\n    def test_total(self):\n        self.assertEqual(sum([3, 4]), 7)\nresult = unittest.TestResult()\nunittest.defaultTestLoader.loadTestsFromTestCase(Checks).run(result)\nprint(result.wasSuccessful())",
      "True",
      "False",
      "7",
      "None",
    ],
    [
      ["Test case", "An isolated check of required behavior"],
      ["Fixture", "Controlled input and setup used by a test"],
      ["Assertion", "A comparison with the required outcome"],
    ],
    [
      "Prepare the known input",
      "Assert the expected total",
      "Inspect the test outcome",
    ],
    [
      "Which boundary cases fit a pass threshold of 60?",
      "59, 60 and 61",
      "Only 1000",
      "Only a filename",
      "The fixture three plus four matches seven, so the reported test outcome is True.",
    ],
    [
      [
        "Assert empty total and ordinary total.",
        "self.assertEqual(total([]), 0)\nself.assertEqual(total([3, 4]), 7)",
        ["Use a TestCase method", "Provide the total function"],
      ],
      [
        "Assert invalid quantity is rejected.",
        "with self.assertRaises(ValueError):\n    quantity(-1)",
        [
          "Provide quantity's input validation",
          "Expect the intended exception type",
        ],
      ],
    ],
    [
      "Check a calculation against its acceptance sheet",
      "The sheet says values three and four must total seven.",
      [
        [
          "Choose the controlled fixture.",
          "Test input comes from the requirement.",
        ],
        ["Compare actual and expected.", "An assertion checks behavior."],
        [
          "Include boundaries and failures too.",
          "One ordinary fixture is not enough for the whole contract.",
        ],
      ],
      "Explain fixtures and assertions with a calculation acceptance sheet.",
    ],
  ),
  unit(
    "asyncio",
    "Asyncio, awaiting & concurrent tasks",
    "Advanced",
    "async def creates coroutine functions; their work runs when awaited or scheduled. Await suspends the current coroutine while compatible async work can proceed. asyncio.gather combines task outcomes, while failures and cancellation need deliberate handling. CPU-heavy synchronous work can still block the event loop; async does not make every operation parallel.",
    [
      "import asyncio\nasync def score(n):\n    await asyncio.sleep(0)\n    return n\nasync def main():\n    values = await asyncio.gather(score(3), score(4))\n    print(sum(values))\nasyncio.run(main())",
      "7",
      "3",
      "4",
      "None",
    ],
    [
      ["Coroutine", "An awaitable execution flow defined by async code"],
      ["await", "Suspends this flow until an awaitable completes"],
      ["gather", "Combines outcomes of scheduled awaitable work"],
    ],
    [
      "Create the coroutine work",
      "Await its combined completion",
      "Use the returned values",
    ],
    [
      "Does calling an async function alone perform all its work immediately?",
      "No, its coroutine must be awaited or scheduled",
      "Yes, always",
      "Only when named main",
      "The awaited work returns three and four, which sum to seven.",
    ],
    [
      [
        "Await one asynchronous result.",
        "async def load():\n    return await score(7)",
        ["Provide score", "Use it within an async flow"],
      ],
      [
        "Handle an awaited failure explicitly.",
        "async def attempt():\n    try:\n        return await load()\n    except OSError:\n        return None",
        [
          "Catch the intended failure rather than all programming bugs",
          "Document the fallback result",
        ],
      ],
    ],
    [
      "A desk waits without occupying the whole office",
      "Two async requests provide values three and four.",
      [
        [
          "Schedule the compatible work.",
          "Coroutines describe awaitable flows.",
        ],
        [
          "Yield while waiting.",
          "Await allows other compatible work to proceed.",
        ],
        ["Combine completed results.", "gather supplies the returned values."],
      ],
      "Explain awaiting versus CPU parallelism with a shared office.",
    ],
  ),
  unit(
    "regular-expressions",
    "Regular expressions & matching contracts",
    "Intermediate",
    "Regular expressions describe text patterns. fullmatch requires the whole string to satisfy the pattern, while search finds a match within it. Raw strings make backslash-heavy patterns clearer. Keep patterns bounded and understandable; a pattern match is only the validation rule it actually expresses, not complete business verification.",
    [
      'import re\nprint(bool(re.fullmatch(r"[A-Z]{2}[0-9]{3}", "AB123")))',
      "True",
      "False",
      "AB123",
      "None",
    ],
    [
      ["Pattern", "A description of acceptable text structure"],
      ["fullmatch", "Requires the entire input to satisfy the pattern"],
      ["search", "Looks for a matching part within the input"],
    ],
    [
      "Define the intended full pattern",
      "Match the complete identifier",
      "Convert the match result to a boolean",
    ],
    [
      "Does search always validate the entire input?",
      "No, it can match only part of it",
      "Yes, always",
      "Only for uppercase text",
      "AB123 has exactly two uppercase letters followed by three digits, so the full match succeeds.",
    ],
    [
      [
        "Require exactly three decimal digits.",
        'bool(re.fullmatch(r"[0-9]{3}", text))',
        ["Import re", "Do not accept unmatched prefix or suffix text"],
      ],
      [
        "Extract runs of digits for a report.",
        're.findall(r"[0-9]+", "A12 B7")',
        [
          "Expect text matches 12 and 7",
          "Convert and validate numbers separately if needed",
        ],
      ],
    ],
    [
      "A badge follows an exact printing format",
      "A valid badge reads AB123 with two letters and three digits.",
      [
        ["Describe the format.", "The pattern states the structural rule."],
        [
          "Check the entire badge.",
          "fullmatch excludes extra surrounding text.",
        ],
        [
          "Check business identity separately.",
          "Structural matching does not prove a real registered user.",
        ],
      ],
      "Explain full-string pattern matching and its limits using a badge format.",
    ],
  ),
  unit(
    "packaging",
    "Virtual environments, packages & reproducibility",
    "Advanced",
    "A virtual environment isolates project-installed dependencies. A package organizes reusable modules, while project metadata describes building and distribution. Pin or lock dependencies deliberately and test the supported runtime. An environment does not change Python syntax or automatically make untrusted packages safe.",
    [
      'project = {"name": "lumo-report", "version": "0.1.0"}\nprint(project["name"])',
      "lumo-report",
      "0.1.0",
      "Python",
      "None",
    ],
    [
      [
        "Virtual environment",
        "An isolated location for a project's installed dependencies",
      ],
      ["Package", "An organized collection of reusable modules"],
      [
        "Project metadata",
        "Declared information used by build and distribution tooling",
      ],
    ],
    [
      "Create the isolated project environment",
      "Declare its modules and metadata",
      "Install and verify the intended dependencies",
    ],
    [
      "Does a virtual environment alter Python's language syntax?",
      "No, it isolates installed project dependencies",
      "Yes, all operators change",
      "Only for libraries",
      "The metadata names lumo-report; environment and packaging setup are separate project responsibilities.",
    ],
    [
      [
        "Create an isolated environment using the selected Python runtime.",
        "python -m venv .venv",
        [
          "Run this as a shell command, not inside Python code",
          "Choose and document the runtime",
        ],
      ],
      [
        "Write minimal project metadata in pyproject.toml.",
        '[project]\nname = "lumo-report"\nversion = "0.1.0"\nrequires-python = ">=3.11"',
        [
          "This is TOML configuration",
          "Add build tooling and dependencies appropriate to the actual project",
        ],
      ],
    ],
    [
      "Give each workshop its own tool cabinet",
      "A report project needs an isolated set of installed tools and a named package.",
      [
        ["Create its own cabinet.", "The environment isolates dependencies."],
        [
          "Organize reusable tools.",
          "Modules and packages structure the project.",
        ],
        [
          "Record the exact setup.",
          "Metadata and dependency policy support reproducibility.",
        ],
      ],
      "Explain environment isolation, package structure and reproducible setup with workshops.",
    ],
  ),
  unit(
    "project-inventory",
    "Project: validated inventory calculation",
    "Projects",
    "Model inventory records with stable keys and explicit quantity and price rules. Validate records before calculating, separate loading from pure logic and define the empty result. Use suitable numeric representations and overflow/precision rules for the real domain. The fixture is a small in-memory calculation rather than a complete commerce system.",
    [
      'items = [{"quantity": 2, "price": 5}, {"quantity": 3, "price": 4}]\nprint(sum(item["quantity"] * item["price"] for item in items))',
      "22",
      "14",
      "12",
      "10",
    ],
    [
      ["Record", "Fields representing one inventory item"],
      ["Validation", "Checks that records meet the domain's rules"],
      ["Pure calculation", "Logic separate from external loading and display"],
    ],
    [
      "Validate the item records",
      "Compute each quantity times price",
      "Sum the line values",
    ],
    [
      "What should the calculation do with a rejected negative quantity?",
      "Follow the explicit failure contract rather than silently charging it",
      "Always treat it as a normal purchase",
      "Ignore all prices",
      "The two line totals are ten and twelve, giving twenty-two.",
    ],
    [
      [
        "Validate a nonnegative integer quantity.",
        "def valid_quantity(n):\n    return isinstance(n, int) and not isinstance(n, bool) and n >= 0",
        ["Reject boolean values if not allowed", "Check the business rule"],
      ],
      [
        "Create a reusable empty-capable inventory total.",
        'def stock_value(items):\n    return sum(item["quantity"] * item["price"] for item in items)',
        ["Document validated inputs", "An empty list totals zero"],
      ],
    ],
    [
      "Total two validated stock shelves",
      "Two units cost five each and three units cost four each.",
      [
        [
          "Check the stored item rules.",
          "Validation protects the business calculation.",
        ],
        ["Compute each shelf's value.", "The line values are ten and twelve."],
        ["Add the values.", "The inventory total is twenty-two."],
      ],
      "Describe the inventory model, rules and reusable calculation in your own words.",
    ],
  ),
  unit(
    "project-report",
    "Project: tested score-report pipeline",
    "Projects",
    "Build a report by validating records, selecting scores under an explicit rule and returning a summary. Keep file parsing, computation and display separate. Test boundary scores, invalid input and empty data. A reusable pure calculation can then be integrated into a CLI or service with deliberate failure behavior.",
    [
      "scores = [40, 60, 80]\nprint(sum(1 for score in scores if score >= 60))",
      "2",
      "3",
      "1",
      "0",
    ],
    [
      ["Boundary", "The value where the report's selection changes"],
      ["Pipeline", "A series of deliberately separated processing stages"],
      ["Summary", "An aggregate describing the validated input"],
    ],
    [
      "Validate the loaded scores",
      "Apply the inclusive pass rule",
      "Count and test the selected result",
    ],
    [
      "Does score sixty pass this report's rule?",
      "Yes, the threshold includes sixty",
      "No, only above sixty",
      "Only in a nonempty file",
      "Sixty and eighty pass, so the report count is two.",
    ],
    [
      [
        "Write a reusable passing-count function.",
        "def passing(scores):\n    return sum(1 for score in scores if score >= 60)",
        ["Document validated-input expectations", "Empty input returns zero"],
      ],
      [
        "Test the exact pass boundary and empty case.",
        "assert passing([59, 60, 61]) == 2\nassert passing([]) == 0",
        [
          "Use assertions for tests rather than sole production input validation",
          "Include the passing function",
        ],
      ],
    ],
    [
      "Summarize a checked class register",
      "The class register has scores forty, sixty and eighty.",
      [
        ["Check the score range.", "Validation precedes analytics."],
        ["Apply the stated pass cutoff.", "The predicate includes sixty."],
        ["Report and test the count.", "Two valid scores pass the rule."],
      ],
      "Explain how parsing, validation, calculation and reporting form a tested pipeline.",
    ],
  ),
];
