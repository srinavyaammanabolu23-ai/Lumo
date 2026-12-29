export type ConceptExampleContent = {
  title: string;
  situation: string;
  steps: readonly { action: string; meaning: string }[];
  takeaway: string;
  ownWords: string;
};
const step = (action: string, meaning: string) => ({ action, meaning });
export const conceptExamples: Record<string, ConceptExampleContent> = {
  introduction: {
    title: "Give a helper clear instructions",
    situation:
      "You ask a helper to prepare a name badge: read the visitor’s name, write it on the badge, then show the badge.",
    steps: [
      step(
        "First, read the name.",
        "A program follows instructions. This step gets the information the later steps need.",
      ),
      step(
        "Next, write the name on the badge.",
        "Order matters: the helper needs the name before writing it. Python also executes statements in order unless control flow directs it elsewhere.",
      ),
      step(
        "Finally, show the finished badge.",
        "Displaying a result is output. A note describing these instructions helps a reader but is not another task to perform.",
      ),
    ],
    takeaway:
      "Python expresses instructions a computer can follow. Their order and grouping determine what happens; output lets us inspect a result.",
    ownWords:
      "Why does the badge-writing step need to come after the name-reading step? Use that to explain why instruction order matters.",
  },
  variables: {
    title: "One score label, a changing total",
    situation:
      "Imagine a game screen with a label called ‘Player’s score’. The player starts with 10 points, then earns 5 more.",
    steps: [
      step(
        "The label says ‘Player’s score’; the number beside it is 10.",
        "The label tells us which information we mean: it represents the variable’s name. The current number, 10, represents its value.",
      ),
      step(
        "The player earns 5 points, so the new total is 15.",
        "We work out a new value from the old one: 10 plus 5 is 15. We then update what the score name refers to.",
      ),
      step(
        "The same ‘Player’s score’ label now shows 15.",
        "The name still identifies the score, but its current value is different. When the game reads that name again, it gets 15.",
      ),
    ],
    takeaway:
      "A variable is a name a program uses to refer to a value. The same name can refer to a new value later — just as the score label stays the same while the score changes from 10 to 15.",
    ownWords:
      "In this game, which part is the name, which part is the value, and what happens when the player earns points? Use those three ideas to explain a variable in your own words.",
  },
  "data-types": {
    title: "Read the different details on one receipt",
    situation:
      "A café receipt shows 3 drinks, a price of 12.50, the customer name Ari and whether the order has been paid.",
    steps: [
      step(
        "Count the drinks and read the price.",
        "A count is a whole number; a price may need a decimal. Different kinds of values support different useful operations.",
      ),
      step(
        "Read the customer’s name and payment status.",
        "The name is text. The paid status can be true or false. A missing detail can be represented by no value rather than an invented answer.",
      ),
      step(
        "A typed order quantity arrives as the text ‘3’.",
        "Before calculating with it, convert valid numeric text into a number. Text that says ‘three drinks’ cannot be converted directly in the same way.",
      ),
    ],
    takeaway:
      "A data type describes the kind of a value. Recognizing that kind helps us choose an operation or a valid conversion.",
    ownWords:
      "Why would you treat the customer name differently from the drink count when processing this receipt?",
  },
  operators: {
    title: "Work out whether a purchase fits your budget",
    situation:
      "You have 20 coins. Three notebooks cost 5 coins each, and you need to know the total and whether you can afford them.",
    steps: [
      step(
        "Multiply 3 notebooks by 5 coins: the total is 15.",
        "An arithmetic operator calculates a new value from other values.",
      ),
      step(
        "Compare the total, 15, with your budget, 20.",
        "A comparison answers a question with true or false: the total is within the budget.",
      ),
      step(
        "Buy only if the notebooks are affordable and in stock.",
        "A logical ‘and’ requires both conditions to be true. Parentheses can make the intended calculation or condition grouping clear.",
      ),
    ],
    takeaway:
      "Operators calculate values, compare them, or combine conditions. Each answers a specific question about the information.",
    ownWords:
      "Which part calculates the cost, and which part checks whether the purchase is allowed?",
  },
  strings: {
    title: "Prepare a name for a badge",
    situation:
      "A visitor enters ‘  Ari  ’ with extra spaces. You want a tidy badge that says ‘Hello, Ari’.",
    steps: [
      step(
        "Read the letters in Ari, from left to right.",
        "Text is an ordered sequence of characters. Python counts their positions from zero, so the first letter is at position zero.",
      ),
      step(
        "Remove the extra spaces to produce the tidy name Ari.",
        "A string operation produces new text. It does not alter the original string in place.",
      ),
      step(
        "Combine a greeting with the tidy name.",
        "Formatting places values into a readable message. Slicing can also select part of text; its stop position is excluded.",
      ),
    ],
    takeaway:
      "Strings represent text as ordered characters. Text operations help us inspect, select and create readable messages.",
    ownWords:
      "Explain why tidying a name produces a new version of the text rather than changing the original string.",
  },
  "input-output": {
    title: "An order kiosk asks for a ticket quantity",
    situation:
      "A kiosk asks how many tickets you want. You type 3, and each ticket costs 5 coins.",
    steps: [
      step(
        "The kiosk receives what you typed: the text ‘3’.",
        "Input brings information into a program. Python’s input function receives text, even when that text contains digits.",
      ),
      step(
        "Interpret the valid text as the number 3 and calculate 15 coins.",
        "Convert the input before numerical calculation; displaying digits does not automatically make them a number.",
      ),
      step(
        "The kiosk displays ‘3 tickets cost 15 coins’.",
        "Output presents the result. Receiving input and showing output are different steps with different purposes.",
      ),
    ],
    takeaway:
      "Input receives information, processing works with it, and output presents a result the user can understand.",
    ownWords:
      "Describe the input, calculation and output in this ticket order without writing any code.",
  },
  conditionals: {
    title: "Choose one result message for a game",
    situation:
      "A game awards a gold message for scores of at least 80, a pass message for scores of at least 50, and a try-again message otherwise.",
    steps: [
      step(
        "A player scores 65. First check whether it reaches 80.",
        "The first condition is false, so its gold-message branch does not run.",
      ),
      step(
        "Next check whether 65 reaches 50. It does.",
        "The next condition is true, so the pass-message branch runs.",
      ),
      step(
        "Show the pass message and do not choose another branch.",
        "In a single if/elif/else chain, at most one branch runs. The final alternative handles cases where earlier conditions were false.",
      ),
    ],
    takeaway:
      "A conditional selects an action by checking conditions. The order of the checks matters when choosing between several possibilities.",
    ownWords:
      "Why does the player with 65 points get the pass message rather than both the pass and try-again messages?",
  },
  "for-loops": {
    title: "Give one sticker to each student",
    situation:
      "Your attendance list contains Ari, Bo and Cy. Give exactly one sticker to each person on that list.",
    steps: [
      step(
        "Take the first name, Ari, and give Ari one sticker.",
        "One turn uses one item from the collection and performs the repeated action for that item.",
      ),
      step(
        "Take Bo, then Cy, and perform the same action for each.",
        "A for loop advances through the collection. It repeats the action, not the instruction to start again at the first person.",
      ),
      step(
        "Stop when there are no names left.",
        "Three entries mean three turns. An empty list means no turns; repeated entries still get their own turns.",
      ),
    ],
    takeaway:
      "A for loop repeats an action once for each item in a collection. Each item gets its own turn, and the loop ends when the collection is exhausted.",
    ownWords:
      "What is the collection, what action repeats, and how does the helper know when to stop?",
  },
  "while-loops": {
    title: "Fill a container until it reaches its mark",
    situation:
      "A container starts with two cups of water. Its target mark is five cups. Add one cup only while it is below that mark.",
    steps: [
      step(
        "Check the level first. Two cups is below five, so add one.",
        "A while loop checks its condition before doing the repeated action.",
      ),
      step(
        "Check again at three cups, then four cups, adding one each time.",
        "The state changes after each turn. Without that change, a true condition could keep the loop running forever.",
      ),
      step(
        "At five cups, the ‘below five’ condition is false, so stop.",
        "The condition controls whether another turn happens. A break could stop early for a leak; a continue skips remaining work in the current turn and returns to the next check.",
      ),
    ],
    takeaway:
      "A while loop repeats as long as a condition remains true. Check the condition and make sure the repeated work can lead to stopping.",
    ownWords:
      "Why do we check the level again after every cup instead of deciding the number of turns just once?",
  },
  lists: {
    title: "Edit a shopping list while keeping its order",
    situation:
      "Your shopping list starts with bread, milk and apples, in that order. You remember one more item and then change your plan.",
    steps: [
      step(
        "Read the first entry, bread, at position zero.",
        "A list keeps an order, and an index identifies a position. Its first position is zero in Python.",
      ),
      step(
        "Add rice at the end, then replace milk with juice.",
        "A list is mutable: its contents can be changed. Appending and replacing an indexed entry are different operations.",
      ),
      step(
        "Remove the last entry and count what remains.",
        "Removing can return the removed item; length counts remaining positions. Two identical entries would still occupy two positions.",
      ),
    ],
    takeaway:
      "A list is an ordered collection that can change. Positions let us find items; list operations add, replace or remove them.",
    ownWords:
      "How is adding rice different from replacing milk, and why does the list’s order help?",
  },
  "tuples-sets": {
    title: "Keep a fixed date and a guest membership collection",
    situation:
      "A booking records its date as year, month and day. Separately, it keeps the distinct names of guests who checked in.",
    steps: [
      step(
        "Keep the date parts in the order year, month, day.",
        "A tuple is an ordered group whose positions cannot be reassigned. Their order gives each part a meaning.",
      ),
      step(
        "Ari checks in twice, but appears once in the membership collection.",
        "A set keeps distinct members, making it useful for deduplication and membership checks.",
      ),
      step(
        "Ask whether Bo checked in, rather than who is ‘first’ in the set.",
        "Sets have no positional indexing or promised display order. Choose a tuple or a set according to what your task needs.",
      ),
    ],
    takeaway:
      "Tuples preserve an ordered group without position reassignment. Sets track distinct members without positions; they solve a different problem.",
    ownWords:
      "Why is the ordered date suitable for a tuple, while unique checked-in names suit a set?",
  },
  dictionaries: {
    title: "Look up a locker by a student’s name",
    situation:
      "A school directory connects Ari to locker 12 and Bo to locker 18. You want a locker number by name.",
    steps: [
      step(
        "Look up Ari and receive locker 12.",
        "A dictionary maps a key to a value. Ari is the lookup key; 12 is its associated value.",
      ),
      step(
        "Ari moves to locker 20; update Ari’s directory entry.",
        "Assigning the same key again replaces its associated value rather than adding a second entry with that key.",
      ),
      step(
        "Cy has no entry, so report ‘Not assigned’.",
        "A lookup with a default can handle a missing key. Lookup depends on a key, not a list-style numeric position.",
      ),
    ],
    takeaway:
      "A dictionary connects unique keys to values, so a program can look up or update the value associated with a particular key.",
    ownWords:
      "Which part of the directory is the key, which is the value, and what changes when Ari moves lockers?",
  },
  functions: {
    title: "Reuse one delivery-price calculation",
    situation:
      "A delivery desk charges 5 coins per parcel. Different customers bring different numbers of parcels.",
    steps: [
      step(
        "Describe the calculation once: multiply the parcel count by 5.",
        "A function defines reusable work. Its parameter gives a name to information that will be supplied when it is called.",
      ),
      step(
        "A customer brings three parcels; supply 3 to the calculation.",
        "The supplied value is an argument for this call. Another call can supply a different count without redefining the work.",
      ),
      step(
        "Send the calculated total, 15, back to the order process.",
        "Returning a value lets the caller use it. Merely displaying the total is different from returning it.",
      ),
    ],
    takeaway:
      "A function packages reusable work, accepts inputs and can return a result. Calling it runs that work with the supplied arguments.",
    ownWords:
      "What information changes between customers, what work stays the same, and where does the result go?",
  },
  scope: {
    title: "Keep each order’s choices separate",
    situation:
      "A café menu lists mild sauce as the usual choice. A particular order asks for spicy sauce instead.",
    steps: [
      step(
        "Set this order’s sauce to spicy.",
        "An assignment inside a function normally creates or updates a local name for that call.",
      ),
      step(
        "The menu’s usual sauce remains mild.",
        "A same-named outer binding is separate; changing a local binding does not automatically replace it.",
      ),
      step(
        "Give the next order its own fresh list of extras.",
        "A mutable default created once can be reused across calls and retain changes. Create a fresh collection when each call needs independent state.",
      ),
    ],
    takeaway:
      "Scope determines which binding a name refers to. Separate calls need care with shared mutable defaults so one call’s changes do not unexpectedly carry over.",
    ownWords:
      "Why should a customer’s spicy-sauce choice leave the usual menu choice unchanged? How could a shared extras list cause a different problem?",
  },
  comprehensions: {
    title: "Prepare price labels for affordable items",
    situation:
      "Three items cost 4, 8 and 12 coins. You want new labels only for items costing at most 8 coins.",
    steps: [
      step(
        "Consider each price in the original collection.",
        "A comprehension iterates over input items, just as a loop does.",
      ),
      step(
        "Keep 4 and 8; leave out 12.",
        "An optional condition filters which input items will produce results.",
      ),
      step(
        "Create a label for each kept price and collect the labels.",
        "An expression transforms each kept item into an output item in a new list; the original list is not automatically replaced.",
      ),
    ],
    takeaway:
      "A list comprehension builds a new list by considering items, optionally filtering them, and producing a result for each item kept.",
    ownWords:
      "Which step chooses eligible items, and which step creates the new labels?",
  },
  modules: {
    title: "Use a reusable calculation toolkit",
    situation:
      "Two different projects need the same rounding calculation. You keep reusable calculations together rather than rewriting them in every project.",
    steps: [
      step(
        "Group related reusable calculations in one toolkit.",
        "A Python module groups reusable code, commonly in a file.",
      ),
      step(
        "Bring the toolkit into a project and identify the calculation you need.",
        "Importing makes module members available by name. A module name helps show which toolkit a member belongs to.",
      ),
      step(
        "Alternatively, bring in just the chosen member or give it a local alias.",
        "Different import forms change which names are available locally. An alias changes the local spelling, not the underlying calculation.",
      ),
    ],
    takeaway:
      "Modules organize reusable code. Imports let a program refer to that code through available names rather than copying its implementation.",
    ownWords:
      "How does importing the toolkit differ from rewriting its calculation in each project?",
  },
  exceptions: {
    title: "Handle a ticket quantity that cannot be read",
    situation:
      "A ticket form expects a numeric quantity, but someone enters ‘three please’ instead of digits.",
    steps: [
      step(
        "Try to convert the entered text to a number.",
        "An operation can fail to finish normally. Invalid numeric text raises a specific conversion exception.",
      ),
      step(
        "Handle that expected failure with a clear request for digits.",
        "A matching exception handler supplies a recovery path instead of pretending the conversion succeeded.",
      ),
      step(
        "Leave unrelated failures visible and carry out needed cleanup.",
        "Catch expected exceptions narrowly. A finally block provides cleanup when control leaves the protected operation, including after a failure.",
      ),
    ],
    takeaway:
      "An exception signals a failed operation. Handling a specific expected exception lets a program recover appropriately while keeping unexpected problems visible.",
    ownWords:
      "Why should the form ask for valid digits instead of inventing a ticket quantity after the failed conversion?",
  },
  files: {
    title: "Keep a reading log after the app closes",
    situation:
      "A reading app stores book titles in a text file so the log can be opened again later.",
    steps: [
      step(
        "Open the existing log to read its titles.",
        "A file provides stored data beyond a temporary session. Reading retrieves that data without intentionally replacing it.",
      ),
      step(
        "Choose whether to replace the log or add a new title at the end.",
        "Writing mode replaces existing contents; append mode adds at the end. Choosing the wrong mode can lose previous entries.",
      ),
      step(
        "Close the file when the task ends, even if an error occurs.",
        "A context manager helps release the file reliably. Text encoding determines how characters are represented in the file.",
      ),
    ],
    takeaway:
      "File operations read or write persistent data. Choose the mode carefully and close the resource reliably; this lesson’s examples do not access your actual files.",
    ownWords:
      "Why is appending a new book different from rewriting the whole reading log?",
  },
  classes: {
    title: "Create two players from one design",
    situation:
      "A game defines what a player has — a name and score — and what a player can do, such as earn points.",
    steps: [
      step(
        "Describe the shared player structure and behavior once.",
        "A class defines the structure and behavior its instances will use.",
      ),
      step(
        "Create Ari with 10 points and Bo with 20 points.",
        "These are two objects, or instances, created from the same class. Each can have its own instance attributes.",
      ),
      step(
        "Ari earns 5 points; Ari now has 15 while Bo still has 20.",
        "An instance method acts on the current object. Separate instance state allows one player to change without changing the other.",
      ),
    ],
    takeaway:
      "A class describes a kind of object; instances are individual objects with their own state. Their shared behavior can act on each instance separately.",
    ownWords:
      "Which part describes all players, and which part belongs only to Ari or Bo?",
  },
  libraries: {
    title: "Equip a project with the tools it needs",
    situation:
      "An appointment app needs date calculations and a way to exchange structured booking information. It may also need a separately installed chart tool.",
    steps: [
      step(
        "Use Python’s supplied date and JSON tools.",
        "The standard library comes with Python. Its modules provide reusable capabilities such as working with dates or converting supported data to JSON text.",
      ),
      step(
        "Install a chart package only if the project needs it.",
        "Third-party packages are provided separately from the standard library and become dependencies of the project.",
      ),
      step(
        "Keep this project’s dependencies in its own environment.",
        "A virtual environment helps isolate installed dependencies between projects; it is not a security sandbox for running untrusted code.",
      ),
    ],
    takeaway:
      "Libraries provide reusable tools. Distinguish Python’s standard library from separately installed packages, and manage each project’s dependencies deliberately.",
    ownWords:
      "Which tools already come with Python, which must be installed, and why keep project dependencies separate?",
  },
};
