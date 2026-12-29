import { buildCourse, type TopicSeed } from "../course-types";
const nodeTopics: TopicSeed[] = [
  {
    slug: "runtime",
    title: "Node.js runtime",
    explanation:
      "Node.js runs JavaScript outside the browser. It provides APIs for server and command-line work, but does not automatically provide the browser DOM. console.log displays a value in the process output.",
    code: 'const message = "Ready";\nconsole.log(message);',
    output: "Ready",
    wrongOutputs: ["message", "undefined", "Nothing"],
    terms: [
      ["Runtime", "An environment that executes a language"],
      ["Process", "A running instance of a program"],
      ["console.log", "Displays a value in the process output"],
    ],
    steps: [
      "Save the JavaScript instructions",
      "Start the script with Node.js",
      "Inspect the process output",
    ],
    check: [
      "Is document.querySelector a built-in Node.js DOM API?",
      "No, Node.js does not provide the browser DOM by default",
      "Yes, every JavaScript runtime has a page",
      "Only when a variable is const",
      "The script displays Ready. Node.js executes JavaScript without requiring a browser page or its DOM.",
    ],
    tasks: [
      [
        "Display Server ready from a Node.js script.",
        'console.log("Server ready");',
        ["Use console.log", "Run the script in Node.js"],
      ],
      [
        "Start score at 4, add 2 and display it.",
        "let score = 4;\nscore += 2;\nconsole.log(score);",
        ["Use a reassignable binding", "The result is 6"],
      ],
    ],
    story: [
      "The same language works in another workshop",
      "A worker knows JavaScript. Moving from a browser workshop to a server workshop changes the available tools.",
      [
        [
          "Keep writing JavaScript instructions.",
          "The language stays JavaScript.",
        ],
        [
          "Use the server workshop's tools.",
          "The Node.js runtime supplies APIs such as files and networking.",
        ],
        [
          "Do not assume a web page is present.",
          "Browser DOM tools are not supplied by default.",
        ],
      ],
      "Explain the difference between the language and its runtime using the two workshops.",
    ],
  },
  {
    slug: "modules",
    title: "Modules & imports",
    explanation:
      "A module groups reusable code. ESM import obtains exported functions or values. The node: prefix identifies a built-in Node.js module. These examples use .mjs files or a package configured for ESM.",
    code: 'import { basename } from "node:path";\nconsole.log(basename("/notes/topic.txt"));',
    output: "topic.txt",
    wrongOutputs: ["/notes", "/notes/topic.txt", "undefined"],
    terms: [
      ["Module", "A unit of reusable code"],
      ["Import", "Obtains an exported value from a module"],
      ["Built-in module", "A module provided by Node.js itself"],
    ],
    steps: [
      "Choose the needed module",
      "Import its exported operation",
      "Call that operation with the input",
    ],
    check: [
      "Does node:path require installing a third-party package?",
      "No, it is built into Node.js",
      "Yes, every import needs npm install",
      "It is a browser DOM object",
      "basename selects the final part of the path, topic.txt; node:path is a built-in module.",
    ],
    tasks: [
      [
        "Import basename and display the filename from /images/logo.png.",
        'import { basename } from "node:path";\nconsole.log(basename("/images/logo.png"));',
        ["Use an ESM script", "The result is logo.png"],
      ],
      [
        "Import extname and display the extension of report.txt.",
        'import { extname } from "node:path";\nconsole.log(extname("report.txt"));',
        ["Use the named export", "The result is .txt"],
      ],
    ],
    story: [
      "Borrow one tool from a labelled toolbox",
      "You need a filename tool from the path toolbox rather than making the tool yourself.",
      [
        [
          "Identify the toolbox.",
          "A module groups related reusable operations.",
        ],
        [
          "Borrow the basename tool.",
          "A named import obtains the exported function.",
        ],
        [
          "Give it the full path.",
          "Calling the function produces the final filename.",
        ],
      ],
      "Explain a module and named import using the toolbox.",
    ],
  },
  {
    slug: "files",
    title: "Files & text encodings",
    explanation:
      "The node:fs/promises API offers promise-based file operations. await readFile waits for a result in an async flow. Supplying utf8 returns decoded text rather than a raw Buffer. File operations can fail; real applications must handle permissions and missing files.",
    code: 'import { writeFile, readFile } from "node:fs/promises";\nawait writeFile("note.txt", "Hello", "utf8");\nconst text = await readFile("note.txt", "utf8");\nconsole.log(text);',
    predictionPrompt:
      "In an ESM script where both file operations succeed, what is displayed?",
    output: "Hello",
    wrongOutputs: ["note.txt", "utf8", "undefined"],
    terms: [
      ["File", "Stored data addressed by a path"],
      ["Encoding", "A rule for interpreting bytes as text"],
      ["readFile", "Reads file contents through the chosen API"],
    ],
    steps: [
      "Write the text and wait for success",
      "Read it using UTF-8 decoding",
      "Use the returned text",
    ],
    check: [
      "Why supply utf8 to readFile?",
      "To decode the bytes into text",
      "To rename the file",
      "To guarantee the file exists",
      "The written Hello is read back as text when both operations succeed; utf8 controls decoding, not file availability.",
    ],
    tasks: [
      [
        "Write Study to note.txt using UTF-8.",
        'import { writeFile } from "node:fs/promises";\nawait writeFile("note.txt", "Study", "utf8");',
        ["Use an ESM script", "Await the write"],
      ],
      [
        "Read note.txt as text and handle an error by displaying Retry.",
        'import { readFile } from "node:fs/promises";\ntry { console.log(await readFile("note.txt", "utf8")); }\ncatch (error) { console.log("Retry"); }',
        ["Decode text", "Handle failure"],
      ],
    ],
    story: [
      "Write a note, then read its contents",
      "A clerk writes Hello in a notebook and another clerk reads it after the writing is finished.",
      [
        [
          "Wait until the note is written.",
          "The write operation must finish before the read that depends on it.",
        ],
        [
          "Read using the agreed text format.",
          "An encoding interprets stored bytes as readable text.",
        ],
        [
          "Use Hello, not the notebook's name.",
          "Reading gives the contents; a filename identifies where to read.",
        ],
      ],
      "Explain file paths, contents and encoding using the notebook.",
    ],
  },
  {
    slug: "async",
    title: "Asynchronous work",
    explanation:
      "Promises represent eventual results. await pauses its async flow until a promise settles, while other work can proceed. Handle rejection with try/catch. Awaiting one dependency does not mean all operations must be run sequentially.",
    code: "async function demo() {\n  const value = await Promise.resolve(6);\n  console.log(value);\n}\ndemo();",
    output: "6",
    wrongOutputs: ["Promise", "undefined", "0"],
    terms: [
      ["Promise", "An eventual fulfillment or rejection"],
      ["await", "Waits for a result within an async flow"],
      ["Rejection", "A failed promise result needing handling"],
    ],
    steps: [
      "Start the promised operation",
      "Await the result in the async flow",
      "Use the fulfilled value or handle rejection",
    ],
    check: [
      "Where can try/catch handle a rejected awaited promise?",
      "Around await in the async flow",
      "Only inside a comment",
      "It cannot be handled",
      "Await obtains the fulfilled value 6. A rejected awaited promise can be handled by surrounding try/catch.",
    ],
    tasks: [
      [
        "Await a promise resolving to Ready and display it.",
        'async function demo() { console.log(await Promise.resolve("Ready")); }\ndemo();',
        ["Use async", "Await fulfillment"],
      ],
      [
        "Handle a rejected promise by displaying Retry.",
        'async function demo() {\n  try { await Promise.reject(new Error("Unavailable")); }\n  catch (error) { console.log("Retry"); }\n}\ndemo();',
        ["Handle rejection", "Keep recovery visible"],
      ],
    ],
    story: [
      "Wait for one order while the shop keeps working",
      "A shop promises to prepare an order. Your order flow waits, but other customers can still be served.",
      [
        ["Place the order.", "A promise represents a future outcome."],
        [
          "Wait for your own order.",
          "await pauses that async flow rather than all work.",
        ],
        [
          "Collect it or receive a recovery message.",
          "Fulfillment supplies a value; rejection needs handling.",
        ],
      ],
      "Explain asynchronous waiting using the active shop and your order.",
    ],
  },
  {
    slug: "events",
    title: "Events & listeners",
    explanation:
      "An EventEmitter connects named events with listener functions. Register a listener using on before emitting the event. emit invokes registered listeners synchronously in registration order; this is distinct from asynchronous I/O scheduling.",
    code: 'import { EventEmitter } from "node:events";\nconst bus = new EventEmitter();\nbus.on("ready", () => console.log("Go"));\nbus.emit("ready");',
    output: "Go",
    wrongOutputs: ["ready", "undefined", "Nothing"],
    terms: [
      ["Event", "A named signal that something happened"],
      ["Listener", "A function registered to react to an event"],
      ["emit", "Triggers registered listeners for an event"],
    ],
    steps: [
      "Create the emitter",
      "Register the ready listener",
      "Emit ready to trigger that listener",
    ],
    check: [
      "Must this listener be registered before the emit to receive it?",
      "Yes",
      "No, all past events are replayed",
      "Only if the name is Go",
      "The ready listener is registered first, so emitting ready calls it and displays Go; past events are not automatically replayed.",
    ],
    tasks: [
      [
        "Emit a done event whose listener displays Complete.",
        'import { EventEmitter } from "node:events";\nconst bus = new EventEmitter();\nbus.on("done", () => console.log("Complete"));\nbus.emit("done");',
        ["Register first", "Use the same event name"],
      ],
      [
        "Pass score 7 with an event and display it in the listener.",
        'import { EventEmitter } from "node:events";\nconst bus = new EventEmitter();\nbus.on("score", (value) => console.log(value));\nbus.emit("score", 7);',
        ["Pass an event argument", "Use it in the listener"],
      ],
    ],
    story: [
      "Ring a bell for a waiting helper",
      "A helper agrees to open the door when a ready bell rings.",
      [
        [
          "Arrange the helper's response first.",
          "Registering a listener prepares a reaction.",
        ],
        ["Ring the named bell.", "Emitting signals the specific event."],
        [
          "The helper acts now.",
          "The registered listener responds; the bell does not automatically replay earlier rings.",
        ],
      ],
      "Explain event registration and emission using the waiting helper.",
    ],
  },
  {
    slug: "http",
    title: "HTTP requests & responses",
    explanation:
      "An HTTP server receives requests and sends responses. A response includes a status, headers and a body. res.end finishes the response. Starting a server is different from sending it a request; the handler runs when a matching connection delivers a request.",
    code: 'import { createServer } from "node:http";\ncreateServer((req, res) => {\n  res.statusCode = 200;\n  res.end("Hello");\n}).listen(3000);',
    predictionPrompt:
      "After the server starts, a client makes an HTTP request. What response body is sent?",
    output: "Hello",
    wrongOutputs: ["200", "3000", "Nothing"],
    terms: [
      ["Request", "A client's message asking a server for a resource"],
      ["Response", "The server's reply with status, headers and body"],
      ["Body", "The content carried by a request or response"],
    ],
    steps: [
      "Start the server and receive a request",
      "Prepare status and response content",
      "End and send the response",
    ],
    check: [
      "Is status 200 the response body in this example?",
      "No, the body is Hello",
      "Yes, every response body is a status",
      "The body is the port 3000",
      "A request causes the handler to send body Hello with status 200; the port and status are different from the body.",
    ],
    tasks: [
      [
        "Create a server responding with Ready.",
        'import { createServer } from "node:http";\ncreateServer((req, res) => res.end("Ready")).listen(3000);',
        ["End the response", "The client receives Ready"],
      ],
      [
        "Create a server returning status 404 and body Missing.",
        'import { createServer } from "node:http";\ncreateServer((req, res) => { res.statusCode = 404; res.end("Missing"); }).listen(3000);',
        ["Set status before ending", "Send a body"],
      ],
    ],
    story: [
      "A service counter answers a request",
      "A visitor asks a service counter for a greeting and receives Hello with a success stamp.",
      [
        [
          "Receive the visitor's request.",
          "A client initiates an HTTP interaction.",
        ],
        [
          "Prepare a greeting and a success stamp.",
          "The body is content; the status describes the result.",
        ],
        [
          "Hand over the completed reply.",
          "Ending the response finishes that reply.",
        ],
      ],
      "Explain request, status and body using the counter's reply.",
    ],
  },
  {
    slug: "packages",
    title: "npm & package scripts",
    explanation:
      "package.json describes a project. Its scripts object names commands run by npm run. Dependencies describe external packages; built-in node: modules do not need npm installation. A lockfile records a resolved dependency tree for reproducible installs.",
    code: '{ "scripts": { "greet": "node greet.mjs" } }\n// greet.mjs contains: console.log("Ready");\n// Run: npm run greet',
    predictionPrompt:
      "Ignoring npm's command banner, what does greet.mjs display when npm run greet runs this script?",
    output: "Ready",
    wrongOutputs: ["greet", "node", "Nothing"],
    terms: [
      ["package.json", "A project manifest including scripts and dependencies"],
      ["Script", "A named command run through npm"],
      ["Lockfile", "Records a resolved dependency tree"],
    ],
    steps: [
      "Define the named script in package.json",
      "Run npm run with that script name",
      "Execute the configured command",
    ],
    check: [
      "What command runs a script named greet?",
      "npm run greet",
      "npm install greet always",
      "node package.json",
      "npm run greet executes the configured node greet.mjs command; that file displays Ready.",
    ],
    tasks: [
      [
        "Write package.json with a start script that runs server.mjs.",
        '{ "scripts": { "start": "node server.mjs" } }',
        ["Use valid JSON", "Name the command under scripts"],
      ],
      [
        "Write a check script that runs check.mjs, and name the command to run it.",
        '{ "scripts": { "check": "node check.mjs" } }\n// Run: npm run check',
        ["Configure scripts.check", "Use npm run check"],
      ],
    ],
    story: [
      "A named checklist starts the right task",
      "A workshop has a card named greet that tells a helper to run a greeting procedure.",
      [
        [
          "Write the named task on the manifest.",
          "A package script maps a name to a command.",
        ],
        ["Ask for greet by name.", "npm run selects the configured script."],
        [
          "Run the recorded procedure.",
          "The script is a shortcut to its command, not a new language.",
        ],
      ],
      "Explain a package script using the named workshop checklist.",
    ],
  },
  {
    slug: "environment",
    title: "Environment & configuration",
    explanation:
      "process.env exposes environment variables as strings or undefined. Configuration such as a port can come from the environment; convert and validate numeric values before relying on them. Keep secrets out of public client code and committed examples.",
    code: 'process.env.MODE = "study";\nconst mode = process.env.MODE ?? "development";\nconsole.log(mode);',
    output: "study",
    wrongOutputs: ["development", "undefined", "MODE"],
    terms: [
      [
        "Environment variable",
        "A named configuration value supplied to a process",
      ],
      ["Fallback", "A value used when the intended input is absent"],
      ["Validation", "Checks that configuration has an acceptable form"],
    ],
    steps: [
      "Read the named configuration value",
      "Use a fallback if it is absent",
      "Validate and use the selected value",
    ],
    check: [
      "What type is a present process.env value?",
      "String",
      "Always number",
      "Always boolean",
      "MODE is explicitly set to study, so the fallback is unused. Environment values are strings when present.",
    ],
    tasks: [
      [
        "Read MODE with a fallback of development and display it.",
        'const mode = process.env.MODE ?? "development";\nconsole.log(mode);',
        ["Handle an absent value", "Do not assume a fixed environment"],
      ],
      [
        "Convert PORT to a number, default to 3000, and reject an invalid port.",
        'const port = Number(process.env.PORT ?? "3000");\nif (!Number.isInteger(port) || port < 1 || port > 65535) {\n  throw new Error("Invalid port");\n}\nconsole.log(port);',
        ["Convert the string", "Check integer and range"],
      ],
    ],
    story: [
      "Read a workshop setting before starting",
      "A workshop has a mode label. If no label is supplied, the helper uses the normal development mode.",
      [
        [
          "Look for the supplied mode.",
          "Configuration comes from the process environment.",
        ],
        [
          "Use a default only when no value exists.",
          "A fallback does not replace an existing valid value.",
        ],
        [
          "Check settings before trusting them.",
          "Validation prevents malformed configuration from controlling the program.",
        ],
      ],
      "Explain environment configuration, fallbacks and validation with the mode label.",
    ],
  },
];
export const nodeCourse = buildCourse(
  {
    slug: "nodejs",
    title: "Node.js",
    kind: "JavaScript runtime",
    tone: "teal",
    description: "Use JavaScript for scripts, files, events and HTTP servers.",
    recommendedBefore: "JavaScript fundamentals are recommended.",
    sources: [{ title: "Node.js Learn", href: "https://nodejs.org/en/learn/" }],
  },
  nodeTopics,
);

const app = (body: string) =>
  `import express from "express";\nconst app = express();\n${body}\napp.listen(3000);`;
const expressTopics: TopicSeed[] = [
  {
    slug: "introduction",
    title: "Express applications",
    explanation:
      "Express is a web framework running on Node.js. An app registers handlers and middleware, then listens for requests. app.get matches a GET request at a path; res.send sends its response. These ESM examples assume express is installed.",
    code: app('app.get("/", (req, res) => res.send("Welcome"));'),
    predictionPrompt: "With this server running, what body does GET / return?",
    output: "Welcome",
    wrongOutputs: ["/", "3000", "undefined"],
    terms: [
      ["Framework", "Reusable tools for structuring an application"],
      ["Route", "A method and path associated with a handler"],
      ["Handler", "A function processing a matched request"],
    ],
    steps: [
      "Create the Express application",
      "Register the route handler",
      "Listen and respond to a matching request",
    ],
    check: [
      "Is Express itself a separate programming language?",
      "No, it is a framework used with JavaScript and Node.js",
      "Yes, it replaces JavaScript syntax",
      "It is only a database",
      "The matching handler sends Welcome. Express organizes HTTP behavior on Node.js; it is not a new language.",
    ],
    tasks: [
      [
        "Create GET / returning Hello.",
        app('app.get("/", (req, res) => res.send("Hello"));'),
        ["Install express in the example project", "Register before listening"],
      ],
      [
        "Create GET /ready returning Ready.",
        app('app.get("/ready", (req, res) => res.send("Ready"));'),
        ["Match the path", "Send the body"],
      ],
    ],
    story: [
      "Give a service desk a rule for greeting visitors",
      "A desk has a rule: a visitor requesting the front entrance gets Welcome.",
      [
        ["Set up the desk.", "The application organizes request handling."],
        [
          "Register the greeting rule.",
          "A route associates a method and path with behavior.",
        ],
        [
          "Open and greet matching visitors.",
          "Listening enables incoming requests to reach the handler.",
        ],
      ],
      "Explain the application, route and handler using the desk.",
    ],
  },
  {
    slug: "routing",
    title: "Methods & routes",
    explanation:
      "A route matches both an HTTP method and a path. GET /about and POST /about are different interactions. Register the intended handler; a request with no matching response normally reaches a not-found response.",
    code: app('app.get("/about", (req, res) => res.send("About"));'),
    predictionPrompt: "What body does GET /about return?",
    output: "About",
    wrongOutputs: ["/", "POST", "404"],
    terms: [
      ["HTTP method", "Describes the intended request operation"],
      ["Path", "Identifies the requested location"],
      ["Route match", "Requires the configured method and path"],
    ],
    steps: [
      "Read the request method and path",
      "Find the matching route",
      "Run that route's handler",
    ],
    check: [
      "Does app.get automatically handle POST at that path?",
      "No, the method must match",
      "Yes, all methods are identical",
      "Only if the response is text",
      "GET /about matches the configured GET route and returns About; POST is a different method.",
    ],
    tasks: [
      [
        "Create GET /status returning OK.",
        app('app.get("/status", (req, res) => res.send("OK"));'),
        ["Use app.get", "Match /status"],
      ],
      [
        "Create POST /save returning Saved.",
        app('app.post("/save", (req, res) => res.send("Saved"));'),
        ["Use app.post", "End the response"],
      ],
    ],
    story: [
      "Match both the service and the door",
      "A desk routes requests using the action requested and the door named on a ticket.",
      [
        [
          "Read the action.",
          "The HTTP method tells which operation is requested.",
        ],
        ["Read the destination.", "The path names the route location."],
        [
          "Apply the rule matching both.",
          "A matching path alone is not enough when the method differs.",
        ],
      ],
      "Explain why the method and path both matter using the service ticket.",
    ],
  },
  {
    slug: "parameters",
    title: "Route parameters",
    explanation:
      "A path such as /users/:id contains a named route parameter. Express stores the matched value in req.params.id as text. Treat client input as untrusted and validate it before using it in queries or other sensitive operations.",
    code: app('app.get("/users/:id", (req, res) => res.send(req.params.id));'),
    predictionPrompt: "What body does GET /users/7 return?",
    output: "7",
    wrongOutputs: [":id", "users", "undefined"],
    terms: [
      ["Route parameter", "A named value captured from the path"],
      ["req.params", "Contains matched route parameter values"],
      ["Validation", "Checks whether supplied input is acceptable"],
    ],
    steps: [
      "Match the path pattern",
      "Read the captured id value",
      "Validate and use that value",
    ],
    check: [
      "Is req.params.id already a validated number?",
      "No, it is supplied text",
      "Yes, numeric-looking paths are always safe",
      "It is the route function itself",
      "The path captures text 7. Capturing input is different from validating or converting it.",
    ],
    tasks: [
      [
        "Create /items/:id returning the captured id.",
        app('app.get("/items/:id", (req, res) => res.send(req.params.id));'),
        ["Name the parameter", "Read req.params.id"],
      ],
      [
        "Accept a digits-only id; otherwise return status 400.",
        app(
          'app.get("/items/:id", (req, res) => {\n  if (!/^\\d+$/.test(req.params.id)) return res.status(400).send("Invalid id");\n  res.send(req.params.id);\n});',
        ),
        ["Validate input", "Return after the error response"],
      ],
    ],
    story: [
      "Read the number written on a locker ticket",
      "A ticket uses the shape /lockers/7. The rule names the changing part id.",
      [
        [
          "Match the fixed ticket format.",
          "A route pattern describes fixed and variable path parts.",
        ],
        [
          "Capture the written 7.",
          "req.params gives the matched parameter as text.",
        ],
        [
          "Check that the locker id is acceptable.",
          "Validation is a separate step before relying on supplied input.",
        ],
      ],
      "Explain capturing and validating a route parameter using the locker ticket.",
    ],
  },
  {
    slug: "query",
    title: "Query strings",
    explanation:
      "Query parameters follow ? in a URL and express options such as a search term. req.query is different from req.params. Depending on parser settings and input, query values need not be simple strings; validate the expected shape.",
    code: app(
      'app.get("/search", (req, res) => {\n  const q = typeof req.query.q === "string" ? req.query.q : "";\n  res.send(q);\n});',
    ),
    predictionPrompt: "What body does GET /search?q=loops return?",
    output: "loops",
    wrongOutputs: ["search", "q", "undefined"],
    terms: [
      ["Query string", "URL options supplied after a question mark"],
      ["req.query", "Contains parsed query parameter values"],
      ["Default", "A fallback used when the expected input is absent"],
    ],
    steps: [
      "Read the parsed query option",
      "Check it has the expected string shape",
      "Use it or choose the fallback",
    ],
    check: [
      "Which object holds q in /search?q=loops?",
      "req.query",
      "req.params",
      "res.status",
      "q is an option after ?, so the checked query value loops is sent as the body.",
    ],
    tasks: [
      [
        "Read a string q on /search and use All when it is missing.",
        app(
          'app.get("/search", (req, res) => {\n  const q = typeof req.query.q === "string" ? req.query.q : "All";\n  res.send(q);\n});',
        ),
        ["Check the input shape", "Use a fallback"],
      ],
      [
        "Read a string sort on /items, defaulting to name.",
        app(
          'app.get("/items", (req, res) => {\n  const sort = typeof req.query.sort === "string" ? req.query.sort : "name";\n  res.send(sort);\n});',
        ),
        ["Read req.query.sort", "Use name when absent"],
      ],
    ],
    story: [
      "Add search options to a request ticket",
      "A visitor asks the search desk for results about loops and writes the term after q=.",
      [
        [
          "Find the search option.",
          "A query string supplies options separately from the route path.",
        ],
        [
          "Check that the option is readable text.",
          "Parsed client input must have the expected shape.",
        ],
        [
          "Use the term or a default.",
          "A missing option can have a deliberate fallback.",
        ],
      ],
      "Explain query options and path parameters as different parts of the ticket.",
    ],
  },
  {
    slug: "middleware",
    title: "Middleware & next",
    explanation:
      "Middleware participates in the request pipeline. It may change request data, finish a response or call next to continue. Order matters. A middleware that neither ends the response nor calls next leaves the request waiting.",
    code: app(
      'app.use((req, res, next) => { req.label = "Ready"; next(); });\napp.get("/", (req, res) => res.send(req.label));',
    ),
    predictionPrompt: "What body does GET / return after this middleware runs?",
    output: "Ready",
    wrongOutputs: ["next", "undefined", "Nothing"],
    terms: [
      ["Middleware", "A function participating in the request pipeline"],
      ["next", "Continues to the next matching handler"],
      ["Order", "Determines which pipeline step runs first"],
    ],
    steps: [
      "Run the registered middleware",
      "Attach the label and call next",
      "Let the route send the prepared label",
    ],
    check: [
      "What happens if this middleware neither sends nor calls next?",
      "The request can remain waiting",
      "The next route always runs anyway",
      "Express compiles another language",
      "The middleware supplies Ready, calls next, and the route sends it. Without continuation or a response, the pipeline stalls.",
    ],
    tasks: [
      [
        "Attach label Hello in middleware, then send it from GET /.",
        app(
          'app.use((req, res, next) => { req.label = "Hello"; next(); });\napp.get("/", (req, res) => res.send(req.label));',
        ),
        ["Register middleware first", "Call next"],
      ],
      [
        "Create middleware that directly sends Closed without continuing.",
        app('app.use((req, res) => res.send("Closed"));'),
        ["Finish the response", "Do not call next after sending"],
      ],
    ],
    story: [
      "A reception desk prepares a ticket for the next desk",
      "Reception adds a Ready stamp before passing a ticket to the service desk.",
      [
        [
          "Visit reception first.",
          "Middleware order determines which preparation runs first.",
        ],
        [
          "Stamp and pass the ticket.",
          "next continues the request to another handler.",
        ],
        [
          "The service desk reads the stamp.",
          "Later handlers can use data prepared earlier.",
        ],
      ],
      "Explain middleware order and next using the passed ticket.",
    ],
  },
  {
    slug: "json",
    title: "JSON request bodies",
    explanation:
      "express.json parses suitably labelled JSON request bodies before handlers read req.body. Parsed input still requires validation. res.json sends a JSON response. The Content-Type application/json tells the parser how the body is represented.",
    code: app(
      'app.use(express.json());\napp.post("/score", (req, res) => {\n  const score = req.body?.score;\n  if (typeof score !== "number") return res.status(400).json({ error: "Invalid" });\n  res.json({ score });\n});',
    ),
    predictionPrompt:
      'What JSON body is returned for POST /score with Content-Type application/json and body {"score":7}?',
    output: '{"score":7}',
    wrongOutputs: ['{"error":"Invalid"}', "7", "undefined"],
    terms: [
      ["JSON parser", "Decodes a JSON request body"],
      ["req.body", "Holds the body supplied by a parsing middleware"],
      ["res.json", "Sends a JSON response"],
    ],
    steps: [
      "Parse the incoming JSON body",
      "Validate the score field",
      "Send a JSON result or an error",
    ],
    check: [
      "Does parsing JSON prove that score is a number?",
      "No, validate the field after parsing",
      "Yes, all JSON fields are numeric",
      "Only a GET request needs validation",
      "The supplied numeric score 7 passes validation and is returned in JSON. Parsing and validation are separate.",
    ],
    tasks: [
      [
        "Return a validated numeric count from POST /count.",
        app(
          'app.use(express.json());\napp.post("/count", (req, res) => {\n  if (typeof req.body?.count !== "number") return res.status(400).json({ error: "Invalid" });\n  res.json({ count: req.body.count });\n});',
        ),
        ["Parse before the route", "Validate client input"],
      ],
      [
        "Create GET /ready returning JSON {ready:true}.",
        app('app.get("/ready", (req, res) => res.json({ ready: true }));'),
        ["Use res.json", "Return a boolean"],
      ],
    ],
    story: [
      "Decode a form, then check its entries",
      "A desk receives a form containing score 7 in an agreed data format.",
      [
        [
          "Decode the form.",
          "The parser makes the submitted body available as data.",
        ],
        [
          "Check that score is numeric.",
          "A readable form can still contain invalid field values.",
        ],
        [
          "Send an agreed-format reply.",
          "res.json returns a structured response rather than arbitrary text.",
        ],
      ],
      "Explain why parsing is not the same as validation using the form.",
    ],
  },
  {
    slug: "errors",
    title: "Error handling",
    explanation:
      "Express error-handling middleware has four parameters: err, req, res and next. Passing an error to next moves it to error handlers. Register error middleware after routes. Avoid exposing internal error details in public responses.",
    code: app(
      'app.get("/", (req, res, next) => next(new Error("Internal")));\napp.use((err, req, res, next) => res.status(500).send("Retry"));',
    ),
    predictionPrompt:
      "What body is returned when GET / passes its error to this handler?",
    output: "Retry",
    wrongOutputs: ["Internal", "500", "undefined"],
    terms: [
      ["Error middleware", "A four-parameter handler for request errors"],
      ["next(error)", "Passes a failure into error handling"],
      [
        "Generic response",
        "Explains failure without exposing internal details",
      ],
    ],
    steps: [
      "Pass the route's error to next",
      "Reach the later error middleware",
      "Send a safe error response",
    ],
    check: [
      "Which signature identifies error middleware?",
      "err, req, res, next",
      "req, res only",
      "No parameters",
      "The four-parameter middleware receives the error and sends Retry with status 500 instead of exposing Internal.",
    ],
    tasks: [
      [
        "Pass an error from /fail to a handler returning Retry.",
        app(
          'app.get("/fail", (req, res, next) => next(new Error("Internal")));\napp.use((err, req, res, next) => res.status(500).send("Retry"));',
        ),
        ["Use four handler parameters", "Register after routes"],
      ],
      [
        "Create a final not-found middleware returning status 404 and Missing.",
        app('app.use((req, res) => res.status(404).send("Missing"));'),
        ["Place after real routes", "Return a clear not-found response"],
      ],
    ],
    story: [
      "A service desk passes a problem to a recovery desk",
      "A request cannot be completed, so the desk asks its recovery team to send a safe retry message.",
      [
        ["Signal the problem.", "next(error) enters the error-handling path."],
        [
          "Use the recovery desk.",
          "A specific error handler receives the failure.",
        ],
        [
          "Reply without private workshop details.",
          "A generic response guides the user without exposing internals.",
        ],
      ],
      "Explain error forwarding and safe responses using the recovery desk.",
    ],
  },
  {
    slug: "rest",
    title: "REST-style API responses",
    explanation:
      "An API uses methods, resource paths, statuses and representations to describe interactions. GET commonly reads, POST commonly creates, and DELETE commonly removes. Status 201 signals successful creation. Route naming alone does not implement storage or authorization.",
    code: app(
      'app.post("/items", (req, res) => res.status(201).json({ id: 1 }));',
    ),
    predictionPrompt:
      "What JSON body does POST /items return in this illustrative handler?",
    output: '{"id":1}',
    wrongOutputs: ["201", "items", "undefined"],
    terms: [
      ["Resource", "An entity represented by an API path"],
      ["Status code", "Describes the outcome of an HTTP response"],
      ["Representation", "The data sent to describe a resource"],
    ],
    steps: [
      "Match the resource operation",
      "Choose the outcome status",
      "Send the resource representation",
    ],
    check: [
      "Does this example actually persist a new item?",
      "No, it only sends an illustrative response",
      "Yes, res.json creates a database",
      "Every POST stores data automatically",
      "The handler sends id 1 with status 201. It does not itself save an item or authorize the caller.",
    ],
    tasks: [
      [
        "Create an illustrative POST /notes response with status 201 and id 2.",
        app(
          'app.post("/notes", (req, res) => res.status(201).json({ id: 2 }));',
        ),
        ["Set a creation status", "Do not claim actual persistence"],
      ],
      [
        "Create illustrative GET /items returning an empty array.",
        app('app.get("/items", (req, res) => res.json([]));'),
        ["Use the read method", "Return a JSON array"],
      ],
    ],
    story: [
      "A reply ticket describes an item and its outcome",
      "A service returns a ticket saying item 1 was created, but the desk must still implement the real storage process separately.",
      [
        [
          "Choose the operation and resource.",
          "Methods and paths describe an API interaction.",
        ],
        [
          "Mark the outcome as created.",
          "A status code communicates the result.",
        ],
        [
          "Include the item representation.",
          "Sending a representation is different from implementing durable storage.",
        ],
      ],
      "Explain method, status and representation, and why a reply alone is not persistence.",
    ],
  },
];
export const expressCourse = buildCourse(
  {
    slug: "expressjs",
    title: "Express.js",
    kind: "Node.js web framework",
    tone: "violet",
    description:
      "Build a request pipeline with routes, middleware, JSON and error handling.",
    recommendedBefore: "JavaScript and Node.js fundamentals are recommended.",
    sources: [
      {
        title: "Express routing guide",
        href: "https://expressjs.com/en/guide/routing/",
      },
      {
        title: "Express middleware guide",
        href: "https://expressjs.com/en/guide/using-middleware.html",
      },
    ],
  },
  expressTopics,
);
