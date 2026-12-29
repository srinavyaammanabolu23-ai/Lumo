import { unit } from "./extended";
import type { TopicSeed } from "../course-types";
const app = (body: string) =>
  `import express from "express";\nconst app=express();\n${body}\napp.listen(3000);`;
export const expressAdditions: TopicSeed[] = [
  unit(
    "routers",
    "Routers & modular endpoints",
    "Intermediate",
    "An Express Router groups related routes and middleware. Mounting it under a prefix combines that prefix with its route paths. Keep domain logic separate from HTTP handling so it can be tested independently. Route order and explicit not-found behavior remain important when several routers share an application.",
    [
      app(
        'const router=express.Router(); router.get("/total",(req,res)=>res.json({total:7})); app.use("/reports",router);',
      ),
      '{"total":7}',
      "404",
      '{"total":0}',
      "Nothing",
    ],
    [
      ["Router", "A group of routes and middleware"],
      ["Mount prefix", "The path under which a router is attached"],
      ["Endpoint", "A method and path selecting one operation"],
    ],
    [
      "Mount the report router",
      "Match its total route",
      "Return the report response",
    ],
    [
      "Which path reaches this total route?",
      "/reports/total",
      "/total",
      "/reports",
      "The mount prefix and router path combine; GET /reports/total returns the total seven.",
    ],
    [
      [
        "Create a router with a status endpoint.",
        'const router=express.Router(); router.get("/status",(req,res)=>res.json({ready:true}));',
        ["Return one deliberate response", "Keep the route within its router"],
      ],
      [
        "Mount that router under /service.",
        'app.use("/service",router);',
        [
          "GET /service/status is the combined path",
          "Do not duplicate the prefix inside the router",
        ],
      ],
    ],
    [
      "A service building has departments and desks",
      "The report department contains a total desk.",
      [
        [
          "Enter the reports department.",
          "The mount prefix selects the router.",
        ],
        ["Request its total desk.", "The router route completes the path."],
        ["Receive the report.", "The handler sends the defined response."],
      ],
      "Explain a mounted router as a department with its own relative desks.",
    ],
  ),
  unit(
    "middleware-order",
    "Middleware order & request lifecycle",
    "Intermediate",
    "Express evaluates matching middleware in registration order. A handler must finish a response or pass control with next; doing neither leaves work hanging. Parsers must run before handlers that need parsed bodies. Error middleware follows the operations it handles and uses the four-argument signature.",
    [
      app(
        'app.use((req,res,next)=>{res.locals.total=7;next();}); app.get("/total",(req,res)=>res.json({total:res.locals.total}));',
      ),
      '{"total":7}',
      '{"total":0}',
      "404",
      "Nothing",
    ],
    [
      [
        "Middleware order",
        "The registration sequence controlling request processing",
      ],
      ["next", "Passes control to the next matching handler"],
      [
        "Response completion",
        "Ending the response rather than continuing indefinitely",
      ],
    ],
    [
      "Prepare request-local data",
      "Pass control to the route",
      "Complete the response",
    ],
    [
      "What happens if middleware neither responds nor calls next?",
      "The request can remain unfinished",
      "It automatically returns 200 with a result",
      "Every route is skipped successfully",
      "The first middleware sets seven before the route reads it and finishes the response.",
    ],
    [
      [
        "Register JSON parsing before a route using req.body.",
        'app.use(express.json({limit:"10kb"})); app.post("/items",handler);',
        ["Define handler separately", "Bound the accepted body"],
      ],
      [
        "Place a custom error handler after routes.",
        'app.use((error,req,res,next)=>{if(res.headersSent)return next(error);res.status(500).json({error:"Unavailable"});});',
        [
          "Use four parameters",
          "Do not send another response after headers were sent",
        ],
      ],
    ],
    [
      "An order passes through desks in sequence",
      "The preparation desk supplies a total before the response desk uses it.",
      [
        ["Prepare the request data.", "Earlier middleware runs first."],
        ["Send the order onward.", "next continues the matching chain."],
        [
          "Finish at the response desk.",
          "A handler deliberately completes the response.",
        ],
      ],
      "Explain parser placement and request completion using ordered service desks.",
    ],
  ),
  unit(
    "validation",
    "Schema validation & bounded inputs",
    "Intermediate",
    "Parsing JSON does not validate the business schema. Check required fields, types, ranges and supported keys before using values. Bound request size and distinguish malformed input from unavailable service failures. Return a documented client-error response for rejected inputs rather than exposing internal details.",
    [
      "function valid(body){return Number.isInteger(body?.quantity)&&body.quantity>=1&&body.quantity<=100;} console.log(valid({quantity:3}));",
      "true",
      "false",
      "3",
      "undefined",
    ],
    [
      ["Schema", "The expected structure and types of input"],
      ["Range rule", "The accepted bounds of a numeric field"],
      [
        "Client error",
        "A response indicating the submitted request is invalid",
      ],
    ],
    [
      "Inspect the expected field",
      "Check type and range",
      "Accept only the validated value",
    ],
    [
      "Does express.json guarantee a valid quantity?",
      "No, validate the parsed schema separately",
      "Yes, every JSON number is permitted",
      "Only for POST",
      "Quantity three is a whole number inside the allowed one-to-one-hundred range.",
    ],
    [
      [
        "Reject invalid quantities before creating an item.",
        'if(!valid(req.body)) return res.status(400).json({error:"quantity"});',
        [
          "Provide the valid function",
          "Do not perform the write before validation",
        ],
      ],
      [
        "Bound the accepted JSON body size.",
        'app.use(express.json({limit:"10kb"}));',
        [
          "Choose a limit suited to the API",
          "Handle parser errors deliberately",
        ],
      ],
    ],
    [
      "Check an order form before processing it",
      "A form supplies quantity three to a service accepting one through one hundred.",
      [
        ["Find the required field.", "Schema validation checks structure."],
        [
          "Check type and range.",
          "Parsing alone does not enforce business rules.",
        ],
        ["Proceed only after acceptance.", "The handler uses validated input."],
      ],
      "Explain parsing versus schema and range validation using an order form.",
    ],
  ),
  unit(
    "async-errors",
    "Async handlers & error propagation",
    "Advanced",
    "Express 5 forwards rejected promises returned by handlers to error processing. Await work the response depends on and return promise chains when using them. Callback-based operations still need explicit failure forwarding. Keep one response outcome and place error middleware after the relevant routes.",
    [
      app(
        'app.get("/report",async(req,res)=>{throw new Error("unavailable");}); app.use((error,req,res,next)=>{res.status(503).json({error:"Unavailable"});});',
      ),
      '{"error":"Unavailable"}',
      "200",
      "Nothing",
      '{"total":7}',
    ],
    [
      ["Async handler", "A handler returning a promise for its work"],
      ["Error middleware", "A handler for forwarded failures"],
      ["Returned promise", "Work whose rejection the framework can observe"],
    ],
    [
      "Await the required operation",
      "Forward its rejected outcome",
      "Send the deliberate error response",
    ],
    [
      "Does an unreturned detached promise always reach the handler's error boundary?",
      "No, return or await the required work",
      "Yes, all promises are automatically linked",
      "Only if named result",
      "In Express 5 the thrown async failure reaches the error middleware and produces the stated 503 response.",
    ],
    [
      [
        "Await a report before responding.",
        'app.get("/report",async(req,res)=>{const report=await loadReport();res.json(report);});',
        [
          "Define loadReport",
          "Use Express 5 behavior or explicit forwarding for older versions",
        ],
      ],
      [
        "Forward a callback operation's error.",
        "operation((error,value)=>{if(error)return next(error);res.json(value);});",
        [
          "Use the callback's error convention",
          "Return after forwarding the failure",
        ],
      ],
    ],
    [
      "Wait for the report or route its failure to support",
      "The report desk depends on an asynchronous preparation task.",
      [
        [
          "Wait for the required report.",
          "Await connects its outcome to the handler.",
        ],
        [
          "Observe a preparation failure.",
          "A rejection becomes an error-path result.",
        ],
        [
          "Send the service-error response.",
          "Error middleware defines the client outcome.",
        ],
      ],
      "Explain why required async work must be linked to the request flow.",
    ],
  ),
  unit(
    "static-files",
    "Static assets & filesystem boundaries",
    "Intermediate",
    "express.static serves files from a configured directory. Keep that directory limited to intended public assets and do not use it to expose private data or configuration. Relative paths depend on startup location; an explicit resolved asset root is clearer. Static delivery and authenticated private-file access have different requirements.",
    [
      'import {posix} from "node:path"; const root="/app/public"; console.log(posix.join(root,"logo.svg"));',
      "/app/public/logo.svg",
      "/app/logo.svg",
      "logo.svg",
      "undefined",
    ],
    [
      ["Asset root", "The directory selected for public file delivery"],
      [
        "Public asset",
        "A file intentionally available to unauthenticated clients",
      ],
      ["Filesystem boundary", "The allowed area from which files may be read"],
    ],
    [
      "Choose the intended public root",
      "Locate the requested asset within that design",
      "Serve only deliberately public files",
    ],
    [
      "Should a whole project directory be the static root?",
      "No, select the intended public asset directory",
      "Yes, it safely hides configuration",
      "Only when files are small",
      "The explicit example path locates the logo under the intended public root; access authorization remains a separate concern.",
    ],
    [
      [
        "Mount only a known public directory.",
        'app.use("/assets",express.static(publicRoot));',
        [
          "Resolve publicRoot deliberately",
          "Do not put secrets or private records there",
        ],
      ],
      [
        "Keep private-file access separate.",
        'app.get("/private/:id",verifiedIdentity,authorizedFileHandler);',
        [
          "Provide real verified identity and authorization components",
          "Constrain file lookup independently of route text",
        ],
      ],
    ],
    [
      "A shop displays only its public brochures",
      "Public brochures belong on the display shelf, not the private office cabinet.",
      [
        [
          "Select the public shelf.",
          "The static root is an intentional file boundary.",
        ],
        [
          "Place only public material there.",
          "Static delivery is not private access control.",
        ],
        [
          "Keep private cabinets behind checks.",
          "Private files need separate authorization and constrained lookup.",
        ],
      ],
      "Explain why a static asset directory must differ from the whole project folder.",
    ],
  ),
  unit(
    "views",
    "Templates, escaping & presentation",
    "Intermediate",
    "A template engine renders data into a page. Its escaping rules matter: untrusted values should appear as text rather than executable markup. Keep presentation separate from data retrieval and business calculations. Express render needs a configured engine and template file; the framework does not supply every engine automatically.",
    [
      'const report={name:"Ari",total:7}; console.log(report.total);',
      "7",
      "Ari",
      "undefined",
      "0",
    ],
    [
      ["Template", "A page structure populated with selected data"],
      [
        "Escaping",
        "Encoding text so it is not interpreted as unintended markup",
      ],
      ["View model", "The deliberate data supplied to presentation"],
    ],
    [
      "Prepare the report data",
      "Select the fields the view needs",
      "Render through a configured escaping-aware template",
    ],
    [
      "Is raw insertion of untrusted HTML the same as safe text output?",
      "No, escaping and trusted-markup boundaries matter",
      "Yes, all template modes are identical",
      "Only for headings",
      "The view-model example contains total seven; rendering additionally needs the configured template and engine.",
    ],
    [
      [
        "Pass a deliberate model to an existing report template.",
        'res.render("report",{name:"Ari",total:7});',
        [
          "Configure the engine and template first",
          "Use its escaped-text interpolation",
        ],
      ],
      [
        "Expose only intended fields in the model.",
        "const view={name:record.name,total:record.total};",
        [
          "Do not pass secrets from a full account object",
          "Keep calculation separate from presentation",
        ],
      ],
    ],
    [
      "Fill a printed report form with selected fields",
      "A report template has places for a name and a total.",
      [
        [
          "Prepare the allowed data.",
          "The view model selects intended fields.",
        ],
        [
          "Insert values as text.",
          "Escaping prevents treating data as markup.",
        ],
        [
          "Produce the report page.",
          "A configured engine applies the template.",
        ],
      ],
      "Explain the template, view model and escaping responsibilities.",
    ],
  ),
  unit(
    "sessions",
    "Cookies, sessions & identity lifecycle",
    "Advanced",
    "A cookie stores browser-held data sent with matching requests; a session commonly relates a protected identifier to server-side state. Use maintained session tooling and appropriate expiry, rotation and cookie settings. HttpOnly and Secure serve different protections, while SameSite is only one part of cross-site request policy. A cookie's presence alone does not establish verified identity.",
    [
      "const session={userId:7,expiresAt:200}; const now=100; console.log(now<session.expiresAt);",
      "true",
      "false",
      "7",
      "200",
    ],
    [
      ["Cookie", "Browser-held data sent according to its scope and settings"],
      ["Session", "A managed relationship to application state or identity"],
      ["Expiry", "The point after which the session is no longer accepted"],
    ],
    [
      "Obtain the verified session record",
      "Check its lifetime",
      "Use identity only when the session remains valid",
    ],
    [
      "Does an arbitrary userId cookie prove a person's identity?",
      "No, identity must come from verified session handling",
      "Yes, any browser value is trusted",
      "Only if it is numeric",
      "The controlled session fixture is not yet expired; a real session also requires authentic verification and policy checks.",
    ],
    [
      [
        "Set a non-sensitive preference cookie for an HTTPS app.",
        'res.cookie("theme","light",{secure:true,sameSite:"lax",maxAge:86400000});',
        [
          "This preference is not authentication",
          "Review scope and HTTPS requirements",
        ],
      ],
      [
        "Reject an expired trusted session record.",
        "function active(session,now){return !!session && now<session.expiresAt;}",
        [
          "Obtain the record through verified session handling",
          "Apply server-side expiry and logout behavior",
        ],
      ],
    ],
    [
      "A verified visitor pass has an expiry",
      "A visitor pass is checked against the office's own record.",
      [
        [
          "Verify the issued pass.",
          "Browser-supplied values are not automatically trusted identity.",
        ],
        ["Check its expiration.", "A valid session has a deliberate lifetime."],
        [
          "End access after expiry or logout.",
          "Identity has lifecycle requirements beyond a cookie being present.",
        ],
      ],
      "Explain a cookie versus a verified session using an issued visitor pass.",
    ],
  ),
  unit(
    "identity-access",
    "Authentication & authorization boundaries",
    "Advanced",
    "Authentication establishes verified identity; authorization decides whether that identity may perform a particular action on a particular resource. Obtain identity from a trusted authentication component, not caller-controlled role fields. Check access for each operation, including object ownership. These examples demonstrate decisions from a trusted test identity, not a login implementation.",
    [
      'const trustedUser={id:7,role:"reader"}; const canEdit=user=>user?.role==="editor"; console.log(canEdit(trustedUser));',
      "false",
      "true",
      "7",
      "reader",
    ],
    [
      ["Authentication", "Establishing verified identity"],
      [
        "Authorization",
        "Deciding whether an operation on a resource is allowed",
      ],
      [
        "Trusted identity",
        "Identity obtained through verified server-side authentication",
      ],
    ],
    [
      "Obtain the trusted identity",
      "Apply the action and resource access rule",
      "Proceed only when allowed",
    ],
    [
      "Should a request body role field grant edit access?",
      "No, use verified server-side identity and authorization",
      "Yes, any role string is sufficient",
      "Only when JSON parses",
      "The trusted reader fixture lacks the editor permission and is denied.",
    ],
    [
      [
        "Require the current trusted user to own a record.",
        "function owns(user,record){return !!user && user.id===record.ownerId;}",
        [
          "The identity must be verified",
          "Perform the check on each resource operation",
        ],
      ],
      [
        "Distinguish absent identity from denied permission.",
        "const status=!trustedUser?401:canEdit(trustedUser)?200:403;",
        [
          "401 and 403 represent different outcomes",
          "Do not reveal protected data before the decision",
        ],
      ],
    ],
    [
      "A verified staff badge does not open every cabinet",
      "A reader's verified badge identifies them, but editing has a separate permission rule.",
      [
        ["Verify the badge.", "Authentication establishes identity."],
        [
          "Check access to the requested cabinet.",
          "Authorization is action and resource specific.",
        ],
        [
          "Deny editing for a reader.",
          "Identity alone does not imply every permission.",
        ],
      ],
      "Explain authentication and authorization as two different checks.",
    ],
  ),
  unit(
    "api-tests",
    "HTTP contract tests & test doubles",
    "Advanced",
    "An API test checks method, path, status, headers and body against the contract. Exercise invalid input and failure paths as well as valid requests. Replace external dependencies deliberately when testing handler decisions, then add separate integration coverage for the real adapters. A passing calculation test alone does not verify HTTP routing.",
    [
      "const response={status:200,body:{total:7}}; console.log(response.status===200 && response.body.total===7);",
      "true",
      "false",
      "200",
      "7",
    ],
    [
      ["HTTP contract", "The required request and response behavior"],
      ["Test double", "A controlled replacement for an external collaborator"],
      [
        "Integration test",
        "A check of components working through real boundaries",
      ],
    ],
    [
      "Send the specified request",
      "Inspect status and response data",
      "Compare with the documented contract",
    ],
    [
      "Does testing total([3,4]) alone verify the /total route?",
      "No, the HTTP boundary needs its own check",
      "Yes, every route is then guaranteed",
      "Only on localhost",
      "The response fixture matches the stated status and total, while a real route test also exercises transport and routing.",
    ],
    [
      [
        "Check a malformed request produces the agreed client error.",
        "if(response.status!==400) throw new Error('client-error contract');",
        [
          "Obtain response from an actual invalid-request test",
          "Check the error shape too",
        ],
      ],
      [
        "Supply a deterministic report dependency to handler tests.",
        "const reports={load:async()=>({total:7})};",
        [
          "Use the same interface as the real adapter",
          "Add real-adapter integration checks separately",
        ],
      ],
    ],
    [
      "Test the service desk rather than only its calculator",
      "The desk promises a successful response with total seven.",
      [
        ["Request the promised endpoint.", "The test covers method and route."],
        [
          "Inspect the whole response contract.",
          "Status and body both matter.",
        ],
        [
          "Try invalid and unavailable cases too.",
          "Failure behavior is part of the API contract.",
        ],
      ],
      "Explain unit and HTTP integration checks using a service desk and its calculator.",
    ],
  ),
  unit(
    "security-config",
    "Headers, CORS & operational limits",
    "Advanced",
    "Security settings support an application's explicit trust model. CORS controls browser cross-origin response access; it is not authentication or a universal request blocker. Bound input and request work, use TLS in deployment and keep dependencies maintained. Configure proxy trust deliberately and avoid revealing sensitive diagnostics to clients.",
    [
      "const policy={maxItems:100}; const requested=101; console.log(requested<=policy.maxItems);",
      "false",
      "true",
      "100",
      "101",
    ],
    [
      ["CORS", "A browser policy for cross-origin response access"],
      ["Work limit", "A bound on accepted request workload"],
      [
        "Trust boundary",
        "The distinction between trusted and untrusted sources",
      ],
    ],
    [
      "Define the service's workload policy",
      "Validate the requested amount",
      "Reject work outside the allowed bound",
    ],
    [
      "Does enabling CORS authenticate a caller?",
      "No, authentication and authorization are separate",
      "Yes, all callers become trusted",
      "Only for GET",
      "The request for one hundred and one items exceeds the bound of one hundred.",
    ],
    [
      [
        "Disable a framework identification header.",
        'app.disable("x-powered-by");',
        [
          "This is a small setting, not complete security",
          "Use broader validated application and deployment policies",
        ],
      ],
      [
        "Enforce a bounded page size.",
        "const size=Number(req.query.size??20); if(!Number.isInteger(size)||size<1||size>100) return res.status(400).json({error:'size'});",
        ["Validate before querying", "Do not rely on client controls alone"],
      ],
    ],
    [
      "An entrance sign is not a staff identity check",
      "A service has browser-origin rules, identity checks and capacity limits.",
      [
        [
          "Set browser sharing rules.",
          "CORS has a specific browser access role.",
        ],
        ["Verify identity separately.", "CORS does not grant permission."],
        [
          "Limit accepted workload.",
          "Server-side bounds protect the operation contract.",
        ],
      ],
      "Explain why origin policy, identity and workload limits solve different problems.",
    ],
  ),
  unit(
    "project-notes",
    "Project: validated notes API",
    "Projects",
    "Design a small notes API around stable IDs, text validation and explicit create/list/update/delete operations. Keep the storage adapter separate from route logic and perform real identity and ownership checks before handling private notes. This worked example is a public in-memory fixture: it resets on restart and is not a private production notes service.",
    [
      app(
        'const notes=[{id:1,text:"Read"}]; app.get("/notes",(req,res)=>res.json(notes));',
      ),
      '[{"id":1,"text":"Read"}]',
      "[]",
      "404",
      "Nothing",
    ],
    [
      ["Stable ID", "An identifier independent of list position"],
      ["Storage adapter", "A boundary separating persistence from HTTP logic"],
      ["CRUD", "Create, read, update and delete operations"],
    ],
    [
      "Validate the requested operation",
      "Use the intended storage boundary",
      "Return the defined notes representation",
    ],
    [
      "Does this in-memory list persist after restarting?",
      "No, durable storage is a separate requirement",
      "Yes, Express automatically saves it",
      "Only for one note",
      "GET /notes returns the fixed public note fixture; no persistence or private-account claim is made.",
    ],
    [
      [
        "Validate note text before creating it.",
        'const text=typeof req.body?.text==="string"?req.body.text.trim():""; if(!text || text.length>1000)return res.status(400).json({error:"text"});',
        ["Run the parser first", "Keep text length bounded"],
      ],
      [
        "Define a storage interface for ID lookup.",
        "const store={find:async id=>notes.find(note=>note.id===id)};",
        [
          "This fixture is not durable storage",
          "Check ownership in a real private-notes handler",
        ],
      ],
    ],
    [
      "A note desk separates requests from its filing system",
      "One public note says Read and has identifier one.",
      [
        [
          "Identify the requested operation.",
          "The API contract defines CRUD behavior.",
        ],
        [
          "Use the filing boundary.",
          "An adapter can replace in-memory fixtures with storage.",
        ],
        [
          "Return the intended note data.",
          "Response shape remains deliberate across storage choices.",
        ],
      ],
      "Describe the notes API's validation, identity and persistence responsibilities.",
    ],
  ),
  unit(
    "project-pagination",
    "Project: bounded report pagination",
    "Projects",
    "A paginated endpoint validates limit and offset or a cursor, applies deterministic ordering and returns a bounded page. State whether paging is stable when records change. Keep filters and authorization within the storage query. The fixture illustrates offset-based paging; production workloads may need cursors, indexes and consistent snapshot rules.",
    [
      "const values=[1,2,3,4,5]; const offset=1; const limit=2; console.log(JSON.stringify(values.slice(offset,offset+limit)));",
      "[2,3]",
      "[1,2]",
      "[3,4]",
      "[]",
    ],
    [
      ["Limit", "The maximum number of returned records"],
      ["Offset", "The number of records skipped before the page"],
      ["Stable ordering", "A deterministic sequence defining page boundaries"],
    ],
    [
      "Validate the page parameters",
      "Select a deterministically ordered range",
      "Return at most the allowed record count",
    ],
    [
      "Why define ordering before pagination?",
      "Otherwise page boundaries are not predictable",
      "It removes all data changes",
      "It authenticates callers",
      "Skipping one item and taking two returns the values two and three.",
    ],
    [
      [
        "Validate a bounded integer limit.",
        "function validLimit(n){return Number.isInteger(n)&&n>=1&&n<=100;}",
        [
          "Reject fractions and excessive sizes",
          "Apply validation on the server",
        ],
      ],
      [
        "Create a page with a validated offset and limit.",
        "const page=orderedItems.slice(offset,offset+limit);",
        [
          "Check offset is a nonnegative integer",
          "Define behavior while records change",
        ],
      ],
    ],
    [
      "Request a bounded section of a register",
      "A sorted register contains one through five; the request skips one and asks for two.",
      [
        [
          "Check the request bounds.",
          "Limit and offset must follow the API rules.",
        ],
        ["Use the agreed ordering.", "Predictable ordering defines the range."],
        [
          "Return two and three.",
          "The page contains at most the requested bounded count.",
        ],
      ],
      "Explain bounded paging and changing-data limitations using a sorted register.",
    ],
  ),
];
const requestCases: Record<string, string> = {
  routers: "GET /reports/total",
  "middleware-order": "GET /total",
  "async-errors": "GET /report",
  "project-notes": "GET /notes",
};
for (const topic of expressAdditions)
  if (requestCases[topic.slug])
    topic.predictionPrompt = `Assume Express 5 is installed, the server starts, and a client sends ${requestCases[topic.slug]}. What response body is returned?`;
