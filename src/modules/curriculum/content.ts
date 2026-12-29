export type Question = {
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
};
export type CodingTask = {
  prompt: string;
  starter: string;
  solution: string;
  checks: string[];
};
export type Lesson = {
  execution?: "browser" | "module";
  slug: string;
  title: string;
  group: string;
  description: string;
  explanation: string;
  code: string;
  output: string;
  terms: [string, string][];
  steps: string[];
  prediction: Question;
  quiz: Question[];
  coding: CodingTask[];
};
function q(
  prompt: string,
  answer: string,
  others: string[],
  explanation: string,
): Question {
  return { prompt, answer, options: [answer, ...others], explanation };
}
function task(prompt: string, solution: string, checks: string[]): CodingTask {
  return { prompt, starter: "# Write your solution here\n", solution, checks };
}
function lesson(
  slug: string,
  title: string,
  group: string,
  description: string,
  explanation: string,
  code: string,
  output: string,
  terms: [string, string][],
  steps: string[],
  prediction: Question,
  quiz: Question[],
  coding: CodingTask[],
): Lesson {
  return {
    slug,
    title,
    group,
    description,
    explanation,
    code,
    output,
    terms,
    steps,
    prediction,
    quiz,
    coding,
  };
}
export const lessons: Lesson[] = [
  lesson(
    "introduction",
    "Introduction & Python basics",
    "Getting started",
    "Meet Python, statements, indentation and your first output.",
    "Python reads statements in order. print() displays a value. Text belongs inside matching quotes. Indentation groups statements inside blocks; comments beginning with # explain code without executing.",
    'print("Hello, LUMO!")\nprint(2 + 3)',
    "Hello, LUMO!\n5",
    [
      ["print()", "Displays a value"],
      ["# comment", "Explains code without executing"],
      ["Indentation", "Groups statements in a block"],
    ],
    [
      "Write a statement",
      "Python evaluates the statement",
      "Observe the result",
    ],
    q(
      'What appears for print("Hi")?',
      "Hi",
      ['"Hi"', "print", "Nothing"],
      "print displays the text without its surrounding quotes.",
    ),
    [
      q(
        "Which line is a comment?",
        "# welcome",
        ["print(welcome)", "welcome = 2"],
        "# begins a comment outside a string.",
      ),
      q(
        "What does indentation describe?",
        "Which statements belong to a block",
        ["The output color", "The file name"],
        "Python uses indentation to group block statements.",
      ),
    ],
    [
      task("Display Hello, Python!", 'print("Hello, Python!")', [
        "Use print()",
        "Put the greeting in quotes",
      ]),
      task(
        "Print your name, then print the result of 4 + 5 on the next line.",
        'print("Nia")\nprint(4 + 5)',
        ["Use two statements", "The second output is 9"],
      ),
    ],
  ),
  lesson(
    "variables",
    "Variables & assignment",
    "Getting started",
    "Give values a name and update them.",
    "A variable name refers to a value. Assignment with = binds a name to the value on its right. Reassignment changes that binding. Choose descriptive names, and remember that score and Score are different names.",
    "score = 2\nscore = score + 3\nprint(score)",
    "5",
    [
      ["Variable", "A name referring to a value"],
      ["Assignment", "Binds a name using ="],
      ["Reassignment", "Updates an existing binding"],
    ],
    [
      "Evaluate the right-hand value",
      "Bind the value to the name",
      "Use the name later",
    ],
    q(
      "coins = 4\ncoins = coins + 2\nprint(coins)",
      "6",
      ["4", "2", "42"],
      "The new value is the old 4 plus 2.",
    ),
    [
      q(
        "Which name is valid?",
        "total_score",
        ["2score", "total-score"],
        "Names can contain underscores, but cannot begin with a digit.",
      ),
      q(
        "What does = do here?",
        "Assigns a value",
        ["Tests equality", "Prints a value"],
        "Use == for an equality test and = for assignment.",
      ),
    ],
    [
      task(
        "Create a variable named age with value 18, then print it.",
        "age = 18\nprint(age)",
        ["Assign before reading", "Print the variable"],
      ),
      task(
        "Start points at 10, add 5, and display the updated value.",
        "points = 10\npoints = points + 5\nprint(points)",
        ["Update points", "The result is 15"],
      ),
    ],
  ),
  lesson(
    "data-types",
    "Data types & conversion",
    "Getting started",
    "Recognize numbers, text, booleans and None.",
    'Values have types: int for whole numbers, float for decimal numbers, str for text and bool for True or False. None represents the absence of a value. type() reveals a type. Conversions such as int("8") work only when the value has a valid representation.',
    'count = int("8")\nprint(count + 2)\nprint(type(count).__name__)',
    "10\nint",
    [
      ["int", "Whole-number values"],
      ["str", "Text values"],
      ["bool", "True or False"],
    ],
    [
      "Read the original value",
      "Convert to the required type",
      "Use the converted value",
    ],
    q(
      'print(int("7") + 1)',
      "8",
      ["71", "7", "Error"],
      "int converts valid numeric text to a whole number.",
    ),
    [
      q(
        "What is the type of 3.5?",
        "float",
        ["int", "bool"],
        "A decimal number is a float.",
      ),
      q(
        "Which value represents absence?",
        "None",
        ["False", '"None"'],
        "None is a distinct value; False is a boolean and quoted None is text.",
      ),
    ],
    [
      task(
        'Convert "12" to a number and add 3.',
        'number = int("12")\nprint(number + 3)',
        ["Convert before adding", "Output 15"],
      ),
      task(
        "Store True in is_ready and print its type name.",
        "is_ready = True\nprint(type(is_ready).__name__)",
        ["True is unquoted", "Output bool"],
      ),
    ],
  ),
  lesson(
    "operators",
    "Operators & expressions",
    "Getting started",
    "Calculate, compare and combine conditions.",
    "Arithmetic operators calculate values. / gives a division result, // gives floor division and % gives a remainder. Comparison operators produce booleans. and requires both conditions to be true; or requires at least one. Parentheses make evaluation order clear.",
    "print(7 // 2)\nprint(7 % 2)\nprint(3 < 5 and 5 < 8)",
    "3\n1\nTrue",
    [
      ["%", "Calculates the remainder"],
      ["==", "Tests equality"],
      ["and", "Requires both conditions"],
    ],
    [
      "Evaluate the arithmetic",
      "Evaluate the comparison",
      "Combine boolean results",
    ],
    q(
      "print(10 % 3)",
      "1",
      ["3", "0", "10"],
      "10 is three groups of 3 with 1 left over.",
    ),
    [
      q(
        "Which operator tests equality?",
        "==",
        ["=", "!="],
        "== compares; = assigns and != tests inequality.",
      ),
      q(
        "What is False or True?",
        "True",
        ["False", "None"],
        "or is true when at least one operand is true.",
      ),
    ],
    [
      task(
        "Calculate the remainder when 17 is divided by 5.",
        "print(17 % 5)",
        ["Use %", "Output 2"],
      ),
      task(
        "Check whether age = 20 is at least 18 and below 65.",
        "age = 20\nprint(age >= 18 and age < 65)",
        ["Use two comparisons", "Combine with and"],
      ),
    ],
  ),
  lesson(
    "strings",
    "Strings & text",
    "Working with values",
    "Index, slice and format text.",
    "A string is an ordered sequence of characters. Indexing starts at 0. A slice includes its start and excludes its stop. Strings are immutable: methods return new strings. An f-string inserts values inside braces.",
    'name = "Lumo"\nprint(name[0])\nprint(name.upper())\nprint(f"Hello, {name}!")',
    "L\nLUMO\nHello, Lumo!",
    [
      ["Index", "Selects one character"],
      ["Slice", "Selects a section of text"],
      ["f-string", "Inserts values into text"],
    ],
    ["Create the string", "Apply a text operation", "Use the returned text"],
    q(
      'print("Python"[0:2])',
      "Py",
      ["Pyt", "yt", "Python"],
      "Indices 0 and 1 are included; index 2 is excluded.",
    ),
    [
      q(
        "Does upper() modify the original string?",
        "No, it returns a new string",
        ["Yes, always", "Only for short strings"],
        "Strings cannot be modified in place.",
      ),
      q(
        "Which index selects the first character?",
        "0",
        ["1", "-2"],
        "Python sequences use zero-based indexing.",
      ),
    ],
    [
      task(
        'Print the length of "learning".',
        'word = "learning"\nprint(len(word))',
        ["Use len()", "Output 8"],
      ),
      task(
        'Use an f-string to greet name = "Ari".',
        'name = "Ari"\nprint(f"Hello, {name}!")',
        ["Prefix with f", "Put name inside braces"],
      ),
    ],
  ),
  lesson(
    "input-output",
    "Input & output",
    "Working with values",
    "Read user input and format a response.",
    "input() returns text, even when the user enters digits. Convert numeric text before calculating. print() can display several values or an f-string. In this lesson, supplied input is shown explicitly so you can trace the result without running code.",
    'age_text = "18"  # supplied input\nage = int(age_text)\nprint(f"Next year: {age + 1}")',
    "Next year: 19",
    [
      ["input()", "Reads a line as text"],
      ["int()", "Converts valid whole-number text"],
      ["print()", "Displays the response"],
    ],
    [
      "Read the input text",
      "Convert if calculation is needed",
      "Display the response",
    ],
    q(
      'Supplied input is "4". What is int(input()) + 2?',
      "6",
      ["42", "4", "2"],
      "Conversion makes numeric addition possible.",
    ),
    [
      q(
        "What type does input() return?",
        "str",
        ["int", "float"],
        "input() always returns text.",
      ),
      q(
        'What can happen for int("hello")?',
        "ValueError",
        ["It becomes 0", "It becomes 5"],
        "The text is not a valid integer representation.",
      ),
    ],
    [
      task(
        "Ask for a name and display a greeting.",
        'name = input("Name: ")\nprint(f"Hello, {name}!")',
        ["Read with input()", "Include the entered name"],
      ),
      task(
        "Read a whole-number price and display twice that price.",
        'price = int(input("Price: "))\nprint(price * 2)',
        ["Convert numeric input", "Multiply by 2"],
      ),
    ],
  ),
  lesson(
    "conditionals",
    "Conditions: if, elif & else",
    "Control flow",
    "Choose an action from a condition.",
    "An if statement runs its block when a condition is true. elif checks another condition only if earlier branches did not run. else handles the remaining cases. In one if/elif/else chain, at most one branch runs.",
    'temperature = 30\nif temperature > 25:\n    print("Warm")\nelse:\n    print("Cool")',
    "Warm",
    [
      ["if", "Checks the first condition"],
      ["elif", "Checks an alternative condition"],
      ["else", "Handles the remaining cases"],
    ],
    [
      "Evaluate the condition",
      "Choose the matching branch",
      "Run that branch's block",
    ],
    q(
      'n = 3\nif n > 5:\n    print("A")\nelse:\n    print("B")',
      "B",
      ["A", "A then B", "Nothing"],
      "3 > 5 is false, so the else block runs.",
    ),
    [
      q(
        "How many branches run in one if/elif/else chain?",
        "At most one",
        ["Always all", "Exactly two"],
        "Python stops at the first matching branch.",
      ),
      q(
        "What ends the if header?",
        ":",
        [";", "."],
        "A colon introduces the indented block.",
      ),
    ],
    [
      task(
        "Print Adult if age is at least 18, otherwise Minor.",
        'age = 16\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")',
        ["Use >= 18", "Indent both blocks"],
      ),
      task(
        "Classify n as positive, zero or negative.",
        'n = 0\nif n > 0:\n    print("positive")\nelif n == 0:\n    print("zero")\nelse:\n    print("negative")',
        ["Use if/elif/else", "Test zero with =="],
      ),
    ],
  ),
  lesson(
    "for-loops",
    "For loops & range",
    "Control flow",
    "Repeat an action for each item in order.",
    "A for loop takes each item from an iterable in order and runs the same indented block for it. Repeated values still get separate turns. range(3) supplies 0, 1 and 2; the stop value is excluded. An empty iterable produces no turns.",
    'for fruit in ["apple", "pear"]:\n    print(fruit)',
    "apple\npear",
    [
      ["Iterable", "Supplies items for the loop"],
      ["Loop variable", "Refers to the current item"],
      ["Loop body", "The action repeated each turn"],
    ],
    ["Take the next item", "Run the loop body", "Move to the next item"],
    q(
      "for n in range(3):\n    print(n)",
      "0, 1, 2 on separate lines",
      ["1, 2, 3 on separate lines", "0, 1, 2, 3 on separate lines", "3 only"],
      "range starts at 0 and excludes the stop value 3.",
    ),
    [
      q(
        "How many turns does a loop over [] have?",
        "0",
        ["1", "An unlimited number"],
        "An empty collection has no items to process.",
      ),
      q(
        "What happens to duplicate values in a list?",
        "Each position gets a turn",
        ["Duplicates are skipped", "The loop stops"],
        "Iteration follows positions, not distinct values.",
      ),
    ],
    [
      task(
        'Print each color in ["red", "blue"].',
        'for color in ["red", "blue"]:\n    print(color)',
        ["Iterate over the list", "Print the current color"],
      ),
      task(
        "Print the numbers 1, 2 and 3 with range().",
        "for number in range(1, 4):\n    print(number)",
        ["Start at 1", "Stop at 4, which is excluded"],
      ),
    ],
  ),
  lesson(
    "while-loops",
    "While loops, break & continue",
    "Control flow",
    "Repeat while a condition holds and control each turn.",
    "A while loop checks its condition before each turn. Update the state so the loop can finish. break exits the nearest loop. continue skips the rest of the current turn and returns to the next condition check.",
    "count = 0\nwhile count < 3:\n    print(count)\n    count += 1",
    "0\n1\n2",
    [
      ["while", "Repeats while a condition is true"],
      ["break", "Exits the nearest loop"],
      ["continue", "Skips the rest of this turn"],
    ],
    [
      "Check the loop condition",
      "Run the body if true",
      "Update the state before rechecking",
    ],
    q(
      "n = 0\nwhile n < 2:\n    n += 1\nprint(n)",
      "2",
      ["0", "1", "3"],
      "The loop increments to 2, then the condition is false.",
    ),
    [
      q(
        "What does break do?",
        "Exits the nearest loop",
        ["Restarts the loop", "Skips only the current print"],
        "Execution resumes after that loop.",
      ),
      q(
        "What can cause a loop never to finish?",
        "Its condition stays true",
        ["Its condition starts false", "It uses indentation"],
        "A condition that never becomes false can keep the loop running.",
      ),
    ],
    [
      task(
        "Count down from 3 to 1 using while.",
        "n = 3\nwhile n > 0:\n    print(n)\n    n -= 1",
        ["Decrease n each turn", "Stop when n is 0"],
      ),
      task(
        "Loop through [1, 2, 3] but stop when you encounter 2.",
        "for n in [1, 2, 3]:\n    if n == 2:\n        break\n    print(n)",
        ["Use break", "Only 1 is printed"],
      ),
    ],
  ),
  lesson(
    "lists",
    "Lists & list methods",
    "Collections",
    "Store an ordered collection and change its contents.",
    "Lists are ordered and mutable. Use an index to read or replace one item. append() adds one item at the end; pop() removes and returns an item. A list can contain repeated values. len() counts its positions.",
    'items = ["book", "mug"]\nitems.append("plant")\nprint(items[1])\nprint(len(items))',
    "mug\n3",
    [
      ["append()", "Adds one item at the end"],
      ["pop()", "Removes and returns an item"],
      ["len()", "Counts the list's items"],
    ],
    ["Create the list", "Change its contents", "Inspect the updated list"],
    q(
      "values = [2, 4]\nvalues.append(6)\nprint(values[-1])",
      "6",
      ["2", "4", "3"],
      "-1 refers to the last item, which is now 6.",
    ),
    [
      q(
        "Can a list contain duplicate values?",
        "Yes",
        ["No", "Only if sorted"],
        "Each position is independent.",
      ),
      q(
        "Which operation replaces the first item?",
        "items[0] = value",
        ["items.append(value)", "len(items)"],
        "Index assignment replaces the item at that position.",
      ),
    ],
    [
      task(
        "Create a list with apple and pear, then append grape.",
        'fruits = ["apple", "pear"]\nfruits.append("grape")\nprint(fruits)',
        ["Use append()", "Keep the original two items"],
      ),
      task(
        "Sum the numbers in [2, 3, 4] using a for loop.",
        "total = 0\nfor n in [2, 3, 4]:\n    total += n\nprint(total)",
        ["Start total at 0", "Output 9"],
      ),
    ],
  ),
  lesson(
    "tuples-sets",
    "Tuples & sets",
    "Collections",
    "Choose fixed ordered values or unique members.",
    "A tuple is ordered and cannot have its positions reassigned. A set stores distinct hashable members and has no positional indexing. Use a tuple for a fixed group and a set for membership or deduplication. Do not rely on a set's display order.",
    'point = (2, 5)\ncolors = {"blue", "blue", "pink"}\nprint(point[0])\nprint(len(colors))',
    "2\n2",
    [
      ["Tuple", "An immutable ordered collection"],
      ["Set", "Distinct members without positional indexing"],
      ["in", "Checks membership"],
    ],
    [
      "Decide whether order matters",
      "Decide whether duplicates matter",
      "Choose the collection type",
    ],
    q(
      "print(len({1, 1, 2}))",
      "2",
      ["3", "1", "0"],
      "A set keeps the distinct values 1 and 2.",
    ),
    [
      q(
        "Can you reassign point[0] in a tuple?",
        "No",
        ["Yes", "Only for integers"],
        "Tuple positions are immutable.",
      ),
      q(
        "Which creates an empty set?",
        "set()",
        ["{}", "[]"],
        "{} creates an empty dictionary; [] creates a list.",
      ),
    ],
    [
      task(
        "Create a tuple (3, 7) and print its second item.",
        "point = (3, 7)\nprint(point[1])",
        ["Use tuple parentheses", "Index 1 is the second item"],
      ),
      task(
        "Count unique values in [1, 1, 2, 3].",
        "values = [1, 1, 2, 3]\nprint(len(set(values)))",
        ["Convert to a set", "Output 3"],
      ),
    ],
  ),
  lesson(
    "dictionaries",
    "Dictionaries",
    "Collections",
    "Connect keys with values.",
    "A dictionary maps unique hashable keys to values. Retrieve a value by its key rather than a numeric position. Assigning an existing key replaces its value. get() can supply a default when a key is missing.",
    'student = {"name": "Nia", "score": 8}\nstudent["score"] = 9\nprint(student["name"])\nprint(student.get("level", "beginner"))',
    "Nia\nbeginner",
    [
      ["Key", "Identifies a dictionary entry"],
      ["Value", "The data stored for a key"],
      ["get()", "Reads a key with an optional default"],
    ],
    ["Choose the key", "Look up its value", "Use the value or a default"],
    q(
      'person = {"age": 20}\nperson["age"] = 21\nprint(person["age"])',
      "21",
      ["20", "age", "2"],
      "Assignment replaces the value for the existing key.",
    ),
    [
      q(
        "Can one dictionary store two entries under the same key?",
        "No, the latest assignment replaces the value",
        ["Yes, always", "Only for strings"],
        "Keys uniquely identify entries.",
      ),
      q(
        "How can a missing key return a default?",
        'data.get("key", 0)',
        ['data["key"]', "data.append(0)"],
        "get returns the provided default if the key is absent.",
      ),
    ],
    [
      task(
        "Store a book title and price in a dictionary, then print the title.",
        'book = {"title": "Python", "price": 15}\nprint(book["title"])',
        ["Use key-value pairs", "Look up title"],
      ),
      task(
        'Increment the score in {"score": 4} by 2.',
        'player = {"score": 4}\nplayer["score"] += 2\nprint(player["score"])',
        ["Update the existing key", "Output 6"],
      ),
    ],
  ),
  lesson(
    "functions",
    "Functions & parameters",
    "Reusable code",
    "Name a reusable action and return a result.",
    "def defines a function. Parameters are the names in its definition; arguments are the values supplied when calling it. return sends a value back to the caller. Printing a value is different from returning it. A function without a return value returns None.",
    "def double(number):\n    return number * 2\n\nprint(double(4))",
    "8",
    [
      ["Parameter", "A name in the function definition"],
      ["Argument", "A value supplied in a call"],
      ["return", "Sends a result to the caller"],
    ],
    [
      "Define the function",
      "Call it with an argument",
      "Use its returned result",
    ],
    q(
      "def add(a, b):\n    return a + b\nprint(add(2, 3))",
      "5",
      ["23", "None", "2"],
      "The supplied arguments are added and the result is returned.",
    ),
    [
      q(
        "What happens if no result is returned?",
        "The function returns None",
        ["The function returns 0", "Python always fails"],
        "None is the implicit return value.",
      ),
      q(
        "Which keyword defines a function?",
        "def",
        ["function", "return"],
        "def begins a Python function definition.",
      ),
    ],
    [
      task(
        "Write square(number) that returns number times itself.",
        "def square(number):\n    return number * number\n\nprint(square(3))",
        ["Accept one parameter", "Return rather than only print"],
      ),
      task(
        "Write greet(name) that returns a greeting string.",
        'def greet(name):\n    return f"Hello, {name}!"\n\nprint(greet("Ari"))',
        ["Use the supplied name", "Return text"],
      ),
    ],
  ),
  lesson(
    "scope",
    "Scope & default arguments",
    "Reusable code",
    "Understand local names and optional arguments.",
    "A name assigned inside a function is normally local to that call. It does not replace a same-named outer binding without an explicit global declaration. Default argument values are created when the function is defined; avoid mutable defaults such as [] when you want a fresh collection each call.",
    "score = 10\ndef show():\n    score = 2\n    return score\nprint(show())\nprint(score)",
    "2\n10",
    [
      ["Local name", "A binding inside a function call"],
      ["Default argument", "Used when the caller omits a value"],
      ["None default", "A safe sentinel for a fresh mutable value"],
    ],
    [
      "Call the function",
      "Create its local bindings",
      "Return without replacing outer bindings",
    ],
    q(
      "def add(n, extra=1):\n    return n + extra\nprint(add(4))",
      "5",
      ["4", "1", "Error"],
      "The omitted extra argument uses its default value 1.",
    ),
    [
      q(
        "Where is a normal local variable available?",
        "Inside that function call",
        ["Everywhere in the program", "Only in other files"],
        "Local bindings belong to the function's scope.",
      ),
      q(
        "Why avoid [] as a default for accumulating items?",
        "The same list is reused across calls",
        ["Lists cannot be passed", "Defaults are forbidden"],
        "Mutable defaults are evaluated once at definition time.",
      ),
    ],
    [
      task(
        "Define multiply(n, factor=2) and return the product.",
        "def multiply(n, factor=2):\n    return n * factor\n\nprint(multiply(3))",
        ["Give factor a default", "Output 6 for multiply(3)"],
      ),
      task(
        "Create a fresh list when items is omitted.",
        "def add_item(value, items=None):\n    if items is None:\n        items = []\n    items.append(value)\n    return items",
        ["Default to None", "Create [] inside the call"],
      ),
    ],
  ),
  lesson(
    "comprehensions",
    "List comprehensions",
    "Reusable code",
    "Build a collection with a compact transformation.",
    "A list comprehension evaluates an expression for each item and collects the results. An optional if clause filters input items. Read it as: for each item, keep it if the condition passes, then produce the expression. Prefer a regular loop when the logic becomes difficult to read.",
    "squares = [n * n for n in [1, 2, 3]]\nprint(squares)",
    "[1, 4, 9]",
    [
      ["Expression", "Produces each result item"],
      ["for clause", "Supplies the input items"],
      ["if clause", "Filters which items are included"],
    ],
    [
      "Take an input item",
      "Apply the optional filter",
      "Produce the result expression",
    ],
    q(
      "print([n * 2 for n in [1, 3]])",
      "[2, 6]",
      ["[1, 3]", "[1, 3, 1, 3]", "[4]"],
      "Each input is doubled independently.",
    ),
    [
      q(
        "Which part filters inputs?",
        "The optional if clause",
        ["The list brackets", "print()"],
        "The if clause decides whether an item is included.",
      ),
      q(
        "What does a list comprehension create?",
        "A new list",
        ["A function", "An unchanged input list"],
        "Its results are collected in a new list.",
      ),
    ],
    [
      task(
        "Build a list of cubes for [1, 2, 3].",
        "cubes = [n ** 3 for n in [1, 2, 3]]\nprint(cubes)",
        ["Use n ** 3", "Result [1, 8, 27]"],
      ),
      task(
        "Keep only even values from [1, 2, 3, 4].",
        "evens = [n for n in [1, 2, 3, 4] if n % 2 == 0]\nprint(evens)",
        ["Filter with % 2 == 0", "Result [2, 4]"],
      ),
    ],
  ),
  lesson(
    "modules",
    "Modules & imports",
    "Building programs",
    "Reuse code from another module.",
    "A module is a unit of reusable Python code, commonly a .py file. import binds a module name so its members can be accessed with a dot. from ... import ... binds selected members directly. An alias can give an imported name a shorter local spelling.",
    "import math\nprint(math.sqrt(16))",
    "4.0",
    [
      ["Module", "A unit of reusable Python code"],
      ["import", "Makes a module available by name"],
      ["Alias", "A local name introduced with as"],
    ],
    [
      "Import the module",
      "Select its member",
      "Call the member with an argument",
    ],
    q(
      "import math\nprint(math.floor(3.8))",
      "3",
      ["4", "3.8", "8"],
      "floor returns the greatest integer less than or equal to the value.",
    ),
    [
      q(
        "After import math, how do you call sqrt?",
        "math.sqrt(9)",
        ["sqrt.math(9)", "import.sqrt(9)"],
        "A dot accesses the member of the module.",
      ),
      q(
        "What does import math as m introduce?",
        "The local module name m",
        ["A new Python language", "A function named as"],
        "as assigns a local alias for the imported module.",
      ),
    ],
    [
      task(
        "Import math and calculate the square root of 25.",
        "import math\nprint(math.sqrt(25))",
        ["Access math.sqrt", "Result 5.0"],
      ),
      task(
        "Import floor directly and apply it to 7.9.",
        "from math import floor\nprint(floor(7.9))",
        ["Use from ... import", "Output 7"],
      ),
    ],
  ),
  lesson(
    "exceptions",
    "Errors & exceptions",
    "Building programs",
    "Handle an expected failure and recover clearly.",
    "An exception signals that an operation could not finish normally. try encloses an operation that may fail. except handles a specific exception type. Catch expected failures narrowly so unexpected problems remain visible. finally runs for cleanup when control leaves the try statement.",
    'try:\n    value = int("hello")\nexcept ValueError:\n    print("Enter a whole number")',
    "Enter a whole number",
    [
      ["try", "Encloses an operation that may fail"],
      ["except", "Handles a matching exception"],
      ["finally", "Runs cleanup when leaving the try statement"],
    ],
    [
      "Attempt the operation",
      "Catch the expected exception if it occurs",
      "Provide a recovery response",
    ],
    q(
      'try:\n    print(int("x"))\nexcept ValueError:\n    print("Invalid")',
      "Invalid",
      ["x", "0", "Nothing"],
      "The conversion raises ValueError, which this handler catches.",
    ),
    [
      q(
        'Which failure does int("bad") raise?',
        "ValueError",
        ["KeyError", "IndexError"],
        "The type is text but its content is invalid for this conversion.",
      ),
      q(
        "Why catch a specific exception?",
        "To avoid hiding unrelated failures",
        ["To make all errors disappear", "To skip the try block"],
        "A narrow handler recovers only from the failure you expect.",
      ),
    ],
    [
      task(
        "Handle division by zero and print a friendly message.",
        'try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")',
        ["Catch ZeroDivisionError", "Put the division inside try"],
      ),
      task(
        "Convert input to int, handling invalid numeric text.",
        'try:\n    age = int(input("Age: "))\n    print(age)\nexcept ValueError:\n    print("Please enter a whole number")',
        ["Convert inside try", "Handle ValueError"],
      ),
    ],
  ),
  lesson(
    "files",
    "Files & context managers",
    "Building programs",
    "Read and write text with automatic cleanup.",
    "open() connects to a file. Mode r reads, w writes and truncates an existing file, and a appends. A with statement closes the file when the block ends, including when an exception occurs. Specify an encoding such as utf-8 for text. File examples here are written exercises; they do not access your computer's files.",
    'with open("note.txt", "w", encoding="utf-8") as file:\n    file.write("Hello")',
    "Writes Hello to note.txt; nothing is printed.",
    [
      ["r mode", "Reads an existing file"],
      ["w mode", "Writes and truncates an existing file"],
      ["with", "Closes the file after the block"],
    ],
    [
      "Open the file in the right mode",
      "Read or write inside the block",
      "Leave the block and close the file",
    ],
    q(
      'An existing file contains "Hi". What does opening it with "w" do?',
      "Truncates the existing contents",
      [
        "Appends automatically",
        "Reads without changing it",
        "Keeps the old text until closed",
      ],
      "Write mode truncates the file when it is opened.",
    ),
    [
      q(
        "Which mode appends to a file?",
        "a",
        ["r", "w"],
        "a writes at the end rather than truncating the file.",
      ),
      q(
        "Why use with for a file?",
        "It ensures the file is closed",
        ["It encrypts all text", "It prevents every error"],
        "The context manager performs cleanup on block exit.",
      ),
    ],
    [
      task(
        "Write Learning Python to note.txt using UTF-8.",
        'with open("note.txt", "w", encoding="utf-8") as file:\n    file.write("Learning Python")',
        ["Use with", "Write mode replaces existing contents"],
      ),
      task(
        "Read all text from note.txt and print it.",
        'with open("note.txt", "r", encoding="utf-8") as file:\n    text = file.read()\nprint(text)',
        ["Use read mode", "Call read() inside the block"],
      ),
    ],
  ),
  lesson(
    "classes",
    "Classes & objects",
    "Building programs",
    "Group state and behavior in an object.",
    "A class defines the behavior and structure of its instances. Calling the class creates an object; __init__ initializes its state. self refers to the current instance in an instance method. Each instance can hold its own attributes.",
    'class Pet:\n    def __init__(self, name):\n        self.name = name\n\npet = Pet("Milo")\nprint(pet.name)',
    "Milo",
    [
      ["Class", "Defines a kind of object"],
      ["Instance", "An object created from a class"],
      ["self", "Refers to the current instance"],
    ],
    [
      "Define the class",
      "Create an instance",
      "Read its state or call a method",
    ],
    q(
      "class Box:\n    def __init__(self, size):\n        self.size = size\nb = Box(3)\nprint(b.size)",
      "3",
      ["size", "None", "Box"],
      "__init__ stores the supplied size on this instance.",
    ),
    [
      q(
        "What does __init__ normally do?",
        "Initializes instance state",
        ["Deletes the class", "Imports a module"],
        "It runs to initialize the newly created instance.",
      ),
      q(
        "What does self refer to?",
        "The current instance",
        ["Every class at once", "A global variable"],
        "Instance methods receive the instance as their first argument.",
      ),
    ],
    [
      task(
        "Define Student with a name attribute initialized from an argument.",
        'class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent = Student("Nia")\nprint(student.name)',
        ["Store self.name", "Create an instance"],
      ),
      task(
        "Add a greet method to Student that returns a greeting.",
        'class Student:\n    def __init__(self, name):\n        self.name = name\n\n    def greet(self):\n        return f"Hello, {self.name}!"',
        ["Accept self", "Return a string using the instance name"],
      ),
    ],
  ),
  lesson(
    "libraries",
    "Standard library & packages",
    "Beyond the basics",
    "Choose reusable tools and recognize dependencies.",
    "The standard library ships with Python and includes modules such as math, json and datetime. Third-party packages are installed separately into an environment. A virtual environment isolates project dependencies. json.dumps converts supported Python data to JSON text; json.loads parses JSON text back into Python data.",
    'import json\ntext = json.dumps({"score": 3})\ndata = json.loads(text)\nprint(data["score"])',
    "3",
    [
      ["Standard library", "Modules included with Python"],
      ["Third-party package", "A dependency installed separately"],
      ["Virtual environment", "Isolates a project's installed dependencies"],
    ],
    [
      "Choose an appropriate library",
      "Import the required tool",
      "Use its documented interface",
    ],
    q(
      'import json\nprint(json.loads("[1, 2]")[1])',
      "2",
      ["1", "[1, 2]", "Error"],
      "loads parses a JSON array as a list, then index 1 selects its second item.",
    ),
    [
      q(
        "Which tool parses JSON text?",
        "json.loads",
        ["json.dumps", "print"],
        "loads loads data from a JSON string.",
      ),
      q(
        "Why use a virtual environment?",
        "To isolate project dependencies",
        ["To change Python syntax", "To execute comments"],
        "It separates installed packages between projects.",
      ),
    ],
    [
      task(
        'Parse JSON text {"name": "Ari"} and print the name.',
        'import json\ndata = json.loads(\'{"name": "Ari"}\')\nprint(data["name"])',
        ["Parse with loads", "Look up the name key"],
      ),
      task(
        "Convert a dictionary with score 7 to JSON text.",
        'import json\ntext = json.dumps({"score": 7})\nprint(text)',
        ["Use dumps", "The result is text, not a dictionary"],
      ),
    ],
  ),
];
export const lessonSteps = [
  "Overview",
  "Play games",
  "Quick notes",
  "MCQ practice",
  "Coding questions",
  "Summary & my notes",
];
export function lessonHref(slug: string) {
  return `/explore/programming-languages/python/${slug}`;
}
