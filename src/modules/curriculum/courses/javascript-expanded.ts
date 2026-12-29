import { unit } from "./extended";
import type { TopicSeed } from "../course-types";
export const javascriptAdditions: TopicSeed[] = [
  unit(
    "types-coercion",
    "Types, coercion & strict equality",
    "Intermediate",
    "JavaScript distinguishes primitive types from objects. Some operators convert values implicitly; plus can concatenate text instead of adding numbers. Strict equality avoids equality coercion but still has special cases such as NaN. Validate and convert user input explicitly before arithmetic.",
    ['console.log("3" + 4);', "34", "7", "3", "NaN"],
    [
      ["Primitive", "A basic value such as a string or number"],
      ["Coercion", "Implicit conversion of a value's type"],
      ["Strict equality", "Equality comparison without ordinary type coercion"],
    ],
    [
      "Read the string operand",
      "Apply string concatenation",
      "Display the resulting text",
    ],
    [
      "How can numeric text be prepared for addition?",
      "Convert and validate it explicitly",
      "Assume plus always adds numbers",
      "Rename the string",
      "The string operand makes plus concatenate three and four into 34.",
    ],
    [
      [
        "Convert numeric text and check it is finite.",
        'const n=Number("3"); if(!Number.isFinite(n)) throw new Error("invalid"); console.log(n+4);',
        ["Convert explicitly", "Expect seven"],
      ],
      [
        "Compare numeric three with string three without coercion.",
        'console.log(3 === "3");',
        ["Use strict equality", "Expect false"],
      ],
    ],
    [
      "A form sends text rather than a number",
      "An order form supplies the text three and a numeric extra four.",
      [
        ["Notice the original type.", "The form value is a string."],
        ["Combine without conversion.", "Plus concatenates text in this case."],
        [
          "Convert before arithmetic.",
          "Explicit numeric validation produces the intended sum.",
        ],
      ],
      "Explain why form text needs conversion before a numeric calculation.",
    ],
  ),
  unit(
    "scope-hoisting",
    "Scope, declarations & hoisting",
    "Intermediate",
    "let and const have block scope and cannot be read before their declaration is initialized. var has function scope and different hoisting behavior. const protects the binding, not the mutability of an object. Use explicit scopes and avoid depending on declaration-order surprises.",
    [
      "let score=4; { let score=9; } console.log(score);",
      "4",
      "9",
      "13",
      "undefined",
    ],
    [
      ["Block scope", "Visibility limited to the containing block"],
      ["Binding", "The association between a name and a value"],
      [
        "Temporal dead zone",
        "The period before a lexical declaration is initialized",
      ],
    ],
    [
      "Create the outer binding",
      "Create a separate inner binding",
      "Read the outer value",
    ],
    [
      "Does const make all object properties immutable?",
      "No, it prevents rebinding the variable",
      "Yes, all nested values are frozen",
      "Only for arrays",
      "The inner score is a separate binding, leaving the outer value four.",
    ],
    [
      [
        "Update one outer score without shadowing.",
        "let score=4; { score=9; } console.log(score);",
        ["Do not redeclare the name", "Expect nine"],
      ],
      [
        "Update a property of a const-bound object.",
        "const item={count:1}; item.count=2; console.log(item.count);",
        ["Keep the same binding", "The property may still change"],
      ],
    ],
    [
      "Separate rooms keep separate labels",
      "Two rooms each use a label score for their own board.",
      [
        ["Set the main room's value.", "The outer block contains one binding."],
        [
          "Set the second room's value.",
          "The inner declaration shadows rather than updates it.",
        ],
        ["Return to the main room.", "Its score remains four."],
      ],
      "Explain scope and binding using the two different rooms.",
    ],
  ),
  unit(
    "closures",
    "Closures & retained state",
    "Advanced",
    "A closure retains access to bindings from the scope where its function was created. This can encapsulate state without a global variable. Captured bindings are live, not automatically copied snapshots. Long-lived closures can also retain objects longer than intended, so lifecycle and listener cleanup matter.",
    [
      "function counter(){let n=0; return ()=>++n;} const next=counter(); next(); console.log(next());",
      "2",
      "1",
      "0",
      "undefined",
    ],
    [
      ["Closure", "A function retaining access to its surrounding bindings"],
      ["Lexical scope", "The scope determined by where code is defined"],
      ["Private state", "A binding exposed only through controlled operations"],
    ],
    [
      "Create the local counter binding",
      "Return a function using it",
      "Call again with retained state",
    ],
    [
      "Is n recreated as zero for every call to next?",
      "No, the returned function retains the binding",
      "Yes, always",
      "Only when printing",
      "The same closure increments its retained state twice and displays two.",
    ],
    [
      [
        "Return a function adding a retained offset.",
        "function addBy(offset){return n=>n+offset;}",
        ["Capture the defining scope", "addBy(3)(4) returns seven"],
      ],
      [
        "Create independent counters.",
        "const first=counter(); const second=counter(); console.log(first(),second());",
        [
          "Include counter's definition",
          "Each factory call owns separate state",
        ],
      ],
    ],
    [
      "Keep a private tally at one desk",
      "A desk retains its own tally between customer visits.",
      [
        [
          "Create a tally for this desk.",
          "The factory creates a local binding.",
        ],
        [
          "Keep the increment operation.",
          "The returned function closes over that binding.",
        ],
        [
          "Visit the same desk twice.",
          "Its private state persists between calls.",
        ],
      ],
      "Explain a closure and independent factory state using desk tallies.",
    ],
  ),
  unit(
    "array-methods",
    "Array transformations & aggregation",
    "Intermediate",
    "map transforms each element, filter selects elements and reduce accumulates a result. Supply an initial reduce value when empty input must work. Some array methods mutate the original while others return a new array. Choose the method matching the data task and avoid hidden mutation inside callbacks.",
    [
      "console.log([2,5,8].filter(n=>n>=5).reduce((sum,n)=>sum+n,0));",
      "13",
      "15",
      "2",
      "8",
    ],
    [
      ["map", "Transforms each element into a result"],
      ["filter", "Selects elements satisfying a predicate"],
      ["reduce", "Accumulates values into one result"],
    ],
    [
      "Select values at least five",
      "Start the accumulator at zero",
      "Add the selected values",
    ],
    [
      "Why provide zero as the initial sum?",
      "It defines the result for empty input too",
      "It changes every number to zero",
      "It sorts the array",
      "Five and eight are selected and sum to thirteen.",
    ],
    [
      [
        "Double every value into a new array.",
        "const doubled=values.map(n=>n*2);",
        [
          "Return transformed values",
          "Do not mutate the original elements unnecessarily",
        ],
      ],
      [
        "Sum an empty-capable array.",
        "const total=values.reduce((sum,n)=>sum+n,0);",
        ["Supply the initial accumulator", "An empty array returns zero"],
      ],
    ],
    [
      "Select and total eligible orders",
      "Orders have values two, five and eight.",
      [
        ["Keep only eligible orders.", "filter retains five and eight."],
        ["Begin with an empty total.", "The accumulator starts at zero."],
        ["Add each retained value.", "reduce produces thirteen."],
      ],
      "Explain transformation, selection and aggregation as different processing jobs.",
    ],
  ),
  unit(
    "destructuring",
    "Destructuring, spread & defaults",
    "Intermediate",
    "Destructuring extracts named properties or positions into bindings. Defaults apply when the extracted value is undefined, not every falsy value. Spread copies an object's enumerable own properties or iterable elements; ordinary object spread is a shallow copy. Nested objects can remain shared, so copying is not the same as deep isolation.",
    [
      "const order={quantity:3}; const {quantity=1}=order; console.log(quantity);",
      "3",
      "1",
      "undefined",
      "0",
    ],
    [
      ["Destructuring", "Extracts values into named bindings"],
      ["Default", "A fallback for an undefined extracted value"],
      [
        "Shallow copy",
        "Copies the outer container while nested references may stay shared",
      ],
    ],
    [
      "Read the order object",
      "Extract its quantity property",
      "Use the present value rather than the default",
    ],
    [
      "Does a destructuring default replace zero?",
      "No, zero is a present value",
      "Yes, all falsy values",
      "Only for quantities",
      "The existing quantity is three, so the fallback one is not used.",
    ],
    [
      [
        "Extract a missing label with a default.",
        'const {label="Untitled"}={}; console.log(label);',
        ["The missing property is undefined", "Expect Untitled"],
      ],
      [
        "Create an updated outer object without rebinding the old one.",
        "const updated={...order,quantity:4};",
        [
          "Recognize shallow copying",
          "The explicit property overrides the spread value",
        ],
      ],
    ],
    [
      "Read selected fields from an order card",
      "A card has quantity three and no optional label.",
      [
        [
          "Read quantity by name.",
          "Object destructuring extracts its property.",
        ],
        [
          "Use a fallback only when missing.",
          "Defaults distinguish undefined from zero.",
        ],
        [
          "Copy the outer card when updating it.",
          "Spread does not automatically duplicate nested objects.",
        ],
      ],
      "Explain extraction, defaults and shallow copies using order cards.",
    ],
  ),
  unit(
    "prototypes",
    "Prototypes & property lookup",
    "Advanced",
    "JavaScript objects can delegate property lookup to a prototype. Own properties are different from inherited properties. Use Object.hasOwn when checking whether input supplies a field directly. Avoid treating untrusted keys as permission to write arbitrary prototype-related properties.",
    [
      "const base={price:5}; const item=Object.create(base); console.log(item.price);",
      "5",
      "undefined",
      "0",
      "base",
    ],
    [
      ["Prototype", "An object used for delegated property lookup"],
      ["Own property", "A property present directly on this object"],
      ["Inheritance", "Lookup continuing through an object's prototype chain"],
    ],
    [
      "Create the base property",
      "Create an object delegating to it",
      "Look up the inherited value",
    ],
    [
      "Is price an own property of item here?",
      "No, it is found through the prototype",
      "Yes, Object.create copies every property",
      "Only after printing",
      "The inherited price is five even though item does not own that property.",
    ],
    [
      [
        "Check whether item directly owns price.",
        'console.log(Object.hasOwn(item,"price"));',
        ["Use an own-property check", "Expect false for the example"],
      ],
      [
        "Add a direct overriding price.",
        "item.price=9; console.log(item.price);",
        ["The base price stays five", "Own lookup takes precedence"],
      ],
    ],
    [
      "A branch shop uses a shared price sheet",
      "The branch has no local price and consults the parent sheet.",
      [
        [
          "Keep a shared default price.",
          "The prototype supplies delegated properties.",
        ],
        [
          "Look up the branch's price.",
          "Lookup continues when the property is not owned locally.",
        ],
        [
          "Add a local override if needed.",
          "An own property takes precedence.",
        ],
      ],
      "Explain delegated lookup versus copied properties with shop price sheets.",
    ],
  ),
  unit(
    "this",
    "this & call context",
    "Advanced",
    "For ordinary functions, this depends on how the function is called. A method call supplies its receiver, while detaching the method can lose that context. Arrow functions retain the surrounding this rather than receiving their own. Use bind or explicit parameters when callback behavior needs a reliable receiver.",
    [
      "const counter={value:3,read(){return this.value;}}; console.log(counter.read());",
      "3",
      "undefined",
      "0",
      "counter",
    ],
    [
      ["Receiver", "The object supplied by a method call"],
      ["this", "The call context used by an ordinary function"],
      ["bind", "Creates a function with a chosen this value"],
    ],
    [
      "Create the receiver object",
      "Call read as its method",
      "Read the receiver's value",
    ],
    [
      "Does a detached method always retain its receiver?",
      "No, use explicit binding if required",
      "Yes, its name permanently stores the receiver",
      "Only for integers",
      "The method call supplies counter as this and returns three.",
    ],
    [
      [
        "Bind read before passing it as a callback.",
        "const read=counter.read.bind(counter); console.log(read());",
        ["Use the intended receiver", "Expect three"],
      ],
      [
        "Replace the implicit receiver with an explicit input.",
        "const readValue=object=>object.value;",
        ["State the object argument", "Do not rely on callback call context"],
      ],
    ],
    [
      "A request must identify the desk it belongs to",
      "A read operation needs the correct counter desk.",
      [
        [
          "Call through the intended desk.",
          "A method call supplies the receiver.",
        ],
        [
          "Detach the request from its desk.",
          "A callback may lose that receiver.",
        ],
        [
          "Bind or pass the desk explicitly.",
          "The operation regains a predictable context.",
        ],
      ],
      "Explain call context and binding using a desk-specific request.",
    ],
  ),
  unit(
    "classes",
    "Classes, private fields & invariants",
    "Intermediate",
    "Class syntax defines constructors and methods over JavaScript's object model. Private fields restrict direct access outside the class. Constructors establish state and methods maintain invariants. A class is a modelling tool, not a requirement for every function or data structure.",
    [
      "class Counter { #value=0; add(){this.#value++;} read(){return this.#value;} } const c=new Counter(); c.add(); console.log(c.read());",
      "1",
      "0",
      "undefined",
      "2",
    ],
    [
      ["Constructor", "Initializes a new instance"],
      [
        "Private field",
        "State accessible only through the class's permitted code",
      ],
      ["Invariant", "A rule maintained by valid object operations"],
    ],
    [
      "Create the counter instance",
      "Update its private state through a method",
      "Read through its public interface",
    ],
    [
      "Should callers directly edit a private field?",
      "No, use the controlled interface",
      "Yes, any spelling works",
      "Only after reading it",
      "The method increments the counter once, so read returns one.",
    ],
    [
      [
        "Create a wallet initialized with zero balance.",
        "class Wallet { #balance=0; balance(){return this.#balance;} }",
        ["Initialize state", "Expose a controlled accessor"],
      ],
      [
        "Add a deposit method that rejects invalid amounts.",
        'deposit(n){if(!Number.isFinite(n)||n<0) throw new Error("amount"); this.#balance+=n;}',
        [
          "Place the method inside Wallet",
          "Validate before changing the state",
        ],
      ],
    ],
    [
      "Keep a till behind a controlled counter",
      "A cashier uses methods rather than allowing customers to edit the till.",
      [
        [
          "Create known initial state.",
          "The instance starts with a valid balance.",
        ],
        [
          "Use controlled operations.",
          "Methods enforce rules around private state.",
        ],
        [
          "Read the result through an accessor.",
          "The interface exposes the needed behavior.",
        ],
      ],
      "Explain private state and class invariants using the till.",
    ],
  ),
  unit(
    "errors",
    "Exceptions & failure boundaries",
    "Intermediate",
    "Throw an Error when an operation cannot meet its contract. Catch failures where the caller can provide a useful recovery or report; do not silently treat every failure as success. Async rejections need await inside try/catch or a rejection handler. Validate expected bad input before performing sensitive work.",
    [
      'try { throw new Error("Unavailable"); } catch(error) { console.log(error.message); }',
      "Unavailable",
      "Success",
      "undefined",
      "Nothing",
    ],
    [
      ["Error", "An object describing exceptional failure"],
      ["Catch", "Handles a failure crossing the protected boundary"],
      ["Rejection", "A failed promise completion"],
    ],
    [
      "Report the failure",
      "Transfer control to the handler",
      "Present the handled message",
    ],
    [
      "Does ignoring a rejection make the operation successful?",
      "No, its failure still needs an explicit outcome",
      "Yes, always",
      "Only for network requests",
      "The handler displays Unavailable rather than inventing a successful result.",
    ],
    [
      [
        "Reject a non-finite quantity before calculation.",
        'function check(n){if(!Number.isFinite(n)) throw new Error("quantity"); return n;}',
        ["Validate the numeric contract", "Do not continue with NaN"],
      ],
      [
        "Handle an awaited operation's failure.",
        "async function load(){try{return await request();}catch(error){return {ok:false,message:error.message};}}",
        ["Define request separately", "Preserve a clear failure result"],
      ],
    ],
    [
      "An unavailable order goes to support",
      "A request cannot be completed as promised.",
      [
        ["Describe the failure.", "An Error carries useful context."],
        [
          "Handle it at the support boundary.",
          "catch provides a defined recovery or report.",
        ],
        [
          "Tell the caller what happened.",
          "A failed operation must not look like success.",
        ],
      ],
      "Explain where a failure should be reported and handled in an order flow.",
    ],
  ),
  unit(
    "modules",
    "ES modules & project boundaries",
    "Advanced",
    "ES modules export deliberate interfaces and import them into other modules. A module has its own scope; export does not create a global variable. Module loading requires the correct runtime or script type. Keep dependencies explicit and separate reusable logic from startup effects.",
    [
      "export function twice(n){return n*2;}\nconsole.log(twice(3));",
      "6",
      "3",
      "2",
      "Nothing",
    ],
    [
      ["Export", "Makes a named module interface available"],
      ["Import", "Uses another module's exported interface"],
      ["Module scope", "The module's separate lexical environment"],
    ],
    [
      "Define the reusable operation",
      "Expose its named interface",
      "Call the operation with three",
    ],
    [
      "Does export automatically create a browser global?",
      "No, it belongs to the module interface",
      "Yes, always",
      "Only for functions",
      "The module's operation doubles three and displays six; it must run as an ES module.",
    ],
    [
      [
        "Export an addition function from math.mjs.",
        "export function add(a,b){return a+b;}",
        ["Keep the interface explicit", "Avoid unrelated startup side effects"],
      ],
      [
        "Import and use that function in app.mjs.",
        'import {add} from "./math.mjs"; console.log(add(3,4));',
        ["Use a module-aware runtime", "Expect seven"],
      ],
    ],
    [
      "Separate workshops publish named operations",
      "One workshop publishes a doubling operation for other workshops.",
      [
        [
          "Keep internal details in the workshop.",
          "Module scope isolates implementation.",
        ],
        [
          "Publish the selected operation.",
          "An export defines the public interface.",
        ],
        [
          "Use that operation elsewhere.",
          "Imports express explicit dependencies.",
        ],
      ],
      "Explain module boundaries and exports using cooperating workshops.",
    ],
  ),
  unit(
    "dom",
    "DOM selection & safe text updates",
    "Intermediate",
    "The browser DOM represents a page as objects. Select an existing node and handle an absent match. textContent updates text without interpreting it as HTML. Avoid inserting untrusted HTML; application state and displayed content should remain consistent.",
    [
      'const label=document.createElement("p"); label.textContent="Ready"; document.body.append(label); console.log(label.textContent);',
      "Ready",
      "p",
      "undefined",
      "Nothing",
    ],
    [
      ["DOM node", "An object representing part of the page"],
      ["Selection", "Finding the intended existing element"],
      ["textContent", "Reads or writes text without interpreting markup"],
    ],
    ["Create the page node", "Set its plain text", "Attach and read the node"],
    [
      "Which property fits untrusted plain text display?",
      "textContent",
      "Always innerHTML",
      "The CSS filename",
      "The created paragraph holds and displays the plain text Ready.",
    ],
    [
      [
        "Find a status element and update it if present.",
        'const status=document.querySelector("#status"); if(status) status.textContent="Saved";',
        ["Handle an absent node", "Use plain text for this message"],
      ],
      [
        "Create a named heading node.",
        'const h=document.createElement("h2"); h.textContent="Report"; document.body.append(h);',
        ["Choose a meaningful element", "Attach it to the page"],
      ],
    ],
    [
      "Update the right sign on a noticeboard",
      "The page needs a sign saying Ready.",
      [
        ["Find or create the sign.", "A DOM node represents the page element."],
        ["Write the plain message.", "textContent treats the value as text."],
        [
          "Attach it to the noticeboard.",
          "The node becomes part of the visible document.",
        ],
      ],
      "Explain DOM nodes and safe text updates using a noticeboard.",
    ],
  ),
  unit(
    "browser-events",
    "Browser events & listener cleanup",
    "Intermediate",
    "Event listeners respond to interactions such as clicks. The event identifies what happened and its target; propagation can reach ancestor handlers. Register listeners once for the intended lifecycle and remove them when no longer needed. Accessible controls such as buttons support keyboard activation as well as pointer clicks.",
    [
      'let count=0; const button=document.createElement("button"); button.textContent="Add"; button.addEventListener("click",()=>count++); document.body.append(button); button.click(); console.log(count);',
      "1",
      "0",
      "2",
      "undefined",
    ],
    [
      ["Event", "A notification of an interaction or state change"],
      ["Listener", "A function registered to respond to an event"],
      ["Propagation", "The event's passage through related page elements"],
    ],
    [
      "Register one click listener",
      "Activate the button",
      "Read the updated count",
    ],
    [
      "What can happen if the same effect keeps adding listeners without cleanup?",
      "One action can cause repeated unwanted handling",
      "Clicks become impossible in all browsers",
      "The button automatically disappears",
      "One registered listener receives one activation and increments the count once.",
    ],
    [
      [
        "Register a named listener that can be removed later.",
        'function handle(){count++;} button.addEventListener("click",handle);',
        ["Retain the function identity", "Use a real button for activation"],
      ],
      [
        "Remove the named listener during cleanup.",
        'button.removeEventListener("click",handle);',
        [
          "Use the same function and matching event options",
          "Avoid duplicate lifecycle registrations",
        ],
      ],
    ],
    [
      "A doorbell has one registered responder",
      "Pressing a doorbell should alert the responder once.",
      [
        ["Register the response.", "The listener supplies the event behavior."],
        ["Press the doorbell.", "Activation emits the event."],
        [
          "Remove unused responders.",
          "Cleanup prevents stale or duplicate handling.",
        ],
      ],
      "Explain event registration, activation and cleanup using the doorbell.",
    ],
  ),
  unit(
    "fetch",
    "Fetch, HTTP status & JSON parsing",
    "Advanced",
    "fetch returns a promise for a Response. An HTTP error status does not normally reject the fetch promise, so check response.ok before using the body. JSON parsing is another fallible step and parsed values still require validation. The worked example uses a local data URL fixture rather than a remote service.",
    [
      'fetch("data:application/json,%7B%22score%22%3A7%7D").then(response=>{if(!response.ok) throw new Error("HTTP"); return response.json();}).then(data=>console.log(data.score));',
      "7",
      "undefined",
      "200",
      "Nothing",
    ],
    [
      ["Response", "The HTTP result including status and body access"],
      ["response.ok", "Whether the status is in the successful range"],
      ["JSON parsing", "Converts valid JSON text into JavaScript values"],
    ],
    [
      "Obtain and check the response",
      "Parse the expected JSON body",
      "Read the validated score value",
    ],
    [
      "Does every HTTP 404 automatically reject fetch?",
      "No, check the response status",
      "Yes, always",
      "Only with JSON",
      "The successful local fixture parses an object whose score is seven.",
    ],
    [
      [
        "Check a response before parsing it.",
        'async function read(response){if(!response.ok) throw new Error("HTTP"); return await response.json();}',
        [
          "Status and parsing can fail separately",
          "Do not assume the parsed schema is valid",
        ],
      ],
      [
        "Validate a parsed numeric score.",
        'function score(data){if(!Number.isFinite(data.score)) throw new Error("score"); return data.score;}',
        ["Validate the expected field", "Reject missing or non-finite values"],
      ],
    ],
    [
      "Inspect a delivered report before using its contents",
      "A report arrives with a delivery status and encoded data.",
      [
        [
          "Check the delivery status.",
          "Response status is separate from transport success.",
        ],
        ["Open and parse the report.", "The body must contain valid JSON."],
        [
          "Validate its score field.",
          "Successful parsing alone does not establish a valid schema.",
        ],
      ],
      "Explain the separate transport, HTTP, parsing and data-validation checks.",
    ],
  ),
  unit(
    "testing",
    "Behavior tests & debugging",
    "Advanced",
    "A behavior test states inputs and expected observable results. Include ordinary, boundary and failure cases; isolate pure calculations from DOM and network effects. Use the debugger to inspect a failing flow rather than patching symptoms. Avoid tests that merely repeat internal implementation steps.",
    [
      "const passes=n=>n>=60; console.log(passes(59)===false && passes(60)===true);",
      "true",
      "false",
      "60",
      "undefined",
    ],
    [
      ["Boundary case", "An input at or beside a rule's cutoff"],
      [
        "Expected result",
        "The required result stated independently of execution",
      ],
      [
        "Pure function",
        "A calculation depending on its inputs without external effects",
      ],
    ],
    [
      "State the pass boundary",
      "Execute cases on both sides",
      "Compare with the required results",
    ],
    [
      "Which cases are useful for a threshold of 60?",
      "59, 60 and 61",
      "Only 1000",
      "Only the function's name",
      "The checks confirm that 59 fails while 60 passes.",
    ],
    [
      [
        "Write a throwing check for the inclusive boundary.",
        'if(!passes(60)) throw new Error("boundary failed");',
        [
          "Include the behavior definition",
          "The expected result comes from the requirement",
        ],
      ],
      [
        "Test an empty-capable total.",
        'const total=items=>items.reduce((sum,n)=>sum+n,0); if(total([])!==0) throw new Error("empty");',
        ["Specify empty behavior", "Do not depend on DOM state"],
      ],
    ],
    [
      "Check the pass rule against the assessment policy",
      "The policy says sixty and above passes.",
      [
        [
          "State the policy.",
          "The expected result is independent of the code.",
        ],
        [
          "Try values on both sides.",
          "Boundary inputs expose off-by-one errors.",
        ],
        ["Compare the outcomes.", "The test verifies the required behavior."],
      ],
      "Explain meaningful boundary testing using the stated assessment policy.",
    ],
  ),
  unit(
    "project-tasks",
    "Project: accessible task-list logic",
    "Projects",
    "Model tasks with stable IDs, text and completion state. Keep state updates separate from rendering, validate user text and use textContent when displaying it. Persist only a documented data shape and handle unreadable storage. This lesson builds the state calculation; DOM and browser persistence are separate integration steps.",
    [
      'const tasks=[{id:1,text:"Read",done:false},{id:2,text:"Play",done:true}]; console.log(tasks.filter(task=>!task.done).length);',
      "1",
      "2",
      "0",
      "undefined",
    ],
    [
      ["Stable ID", "An identifier that remains tied to the same task"],
      ["State update", "A deliberate change to the task model"],
      ["Rendering", "Presenting the current model in the page"],
    ],
    [
      "Read the task model",
      "Select incomplete tasks",
      "Report the remaining count",
    ],
    [
      "Why should IDs be stable when tasks are reordered?",
      "They identify tasks independently of position",
      "They make every task complete",
      "They replace text validation",
      "Only the Read task is incomplete, so one task remains.",
    ],
    [
      [
        "Complete the task with ID one without mutating the old array.",
        "const updated=tasks.map(task=>task.id===1?{...task,done:true}:task);",
        ["Use the stable ID", "Return the other tasks unchanged"],
      ],
      [
        "Validate a new task label.",
        'function label(input){const text=input.trim(); if(!text || text.length>100) throw new Error("label"); return text;}',
        ["Reject empty or excessive text", "Render it as plain text"],
      ],
    ],
    [
      "Maintain a checklist even when cards move",
      "Task cards can be reordered while their identity stays fixed.",
      [
        [
          "Label each card with an ID.",
          "Identity is separate from sequence position.",
        ],
        [
          "Update one selected card.",
          "A state transformation targets the matching ID.",
        ],
        [
          "Count unfinished cards.",
          "Rendering can use the resulting state summary.",
        ],
      ],
      "Describe the task model, input validation and rendering boundary.",
    ],
  ),
  unit(
    "project-report",
    "Project: validated data summary",
    "Projects",
    "Build a report from validated records using explicit selection and aggregation rules. Keep data loading separate from calculation. Define empty-input results and reject invalid numeric fields. A small deterministic calculation can be tested before connecting a browser form or HTTP API.",
    [
      "const records=[{score:40},{score:60},{score:80}]; console.log(records.filter(record=>record.score>=60).length);",
      "2",
      "3",
      "1",
      "0",
    ],
    [
      ["Schema", "The required structure and types of each record"],
      ["Filter", "A rule selecting report records"],
      ["Aggregation", "A calculation summarizing selected records"],
    ],
    [
      "Validate the records",
      "Apply the inclusive pass rule",
      "Count the selected records",
    ],
    [
      "Is parsed JSON automatically valid report data?",
      "No, validate its structure and values",
      "Yes, JSON guarantees the business schema",
      "Only if it is short",
      "Scores sixty and eighty pass the report rule, producing count two.",
    ],
    [
      [
        "Validate that scores are finite and within zero to one hundred.",
        "function valid(record){return Number.isFinite(record.score)&&record.score>=0&&record.score<=100;}",
        ["Check type and range", "Reject missing values"],
      ],
      [
        "Write a pure passing-count calculation.",
        "const passing=records=>records.filter(record=>record.score>=60).length;",
        [
          "Document validated-input expectations",
          "An empty array returns zero",
        ],
      ],
    ],
    [
      "Prepare an assessment report from checked cards",
      "Cards record forty, sixty and eighty.",
      [
        [
          "Reject invalid card values.",
          "Schema and range checks protect the calculation.",
        ],
        [
          "Apply the stated boundary.",
          "Sixty and eighty satisfy the predicate.",
        ],
        ["Publish the summary count.", "The pure calculation produces two."],
      ],
      "Explain how validation, calculation and loading stay separate in a report.",
    ],
  ),
];
for (const topic of javascriptAdditions) {
  if (["dom", "browser-events"].includes(topic.slug))
    topic.execution = "browser";
  if (topic.slug === "modules") topic.execution = "module";
}
