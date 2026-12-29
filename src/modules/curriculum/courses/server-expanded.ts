import { unit } from "./extended";
import type { TopicSeed } from "../course-types";
export const nodeAdditions: TopicSeed[] = [
  unit(
    "buffers-streams",
    "Buffers, streams & backpressure",
    "Intermediate",
    "Buffers represent bytes, while an encoding interprets bytes as text. Streams process data incrementally rather than loading everything into memory. Backpressure limits production when a consumer cannot keep up. Use pipeline-style error and cleanup handling rather than assuming every stream chunk is a complete message.",
    [
      'const bytes=Buffer.from("Hi","utf8"); console.log(bytes.length);',
      "2",
      "Hi",
      "1",
      "0",
    ],
    [
      ["Buffer", "A sequence of bytes"],
      ["Encoding", "A rule translating text and bytes"],
      ["Backpressure", "Flow control when a consumer cannot keep up"],
    ],
    ["Encode the text", "Measure the byte sequence", "Read the byte length"],
    [
      "Is a stream chunk always one complete logical message?",
      "No, parsing must handle chunk boundaries",
      "Yes, always",
      "Only for short filenames",
      "The ASCII text Hi occupies two UTF-8 bytes; other characters can occupy more bytes.",
    ],
    [
      [
        "Encode and decode a known UTF-8 message.",
        'const bytes=Buffer.from("Ready","utf8"); console.log(bytes.toString("utf8"));',
        ["State the encoding", "Expect Ready"],
      ],
      [
        "Copy a file with stream pipeline cleanup.",
        'import {pipeline} from "node:stream/promises"; import {createReadStream,createWriteStream} from "node:fs"; await pipeline(createReadStream("input.txt"),createWriteStream("output.txt"));',
        [
          "Use ESM",
          "Handle pipeline rejection",
          "Avoid loading the whole file",
        ],
      ],
    ],
    [
      "Deliver parcels at the receiver's pace",
      "A delivery line transfers byte parcels to a slower desk.",
      [
        [
          "Keep parcels as byte data.",
          "Buffers hold bytes rather than abstract text.",
        ],
        ["Send manageable pieces.", "Streams process chunks incrementally."],
        [
          "Slow down when the desk is busy.",
          "Backpressure coordinates producer and consumer.",
        ],
      ],
      "Explain encoding, chunks and backpressure using a paced delivery line.",
    ],
  ),
  unit(
    "paths-process",
    "Paths, process arguments & platform assumptions",
    "Intermediate",
    "Path utilities build and inspect paths according to platform rules. process.argv supplies command-line arguments, not automatically validated application data. Normalize and constrain user-supplied paths before opening files. Relative paths depend on the working directory; distinguish them from paths anchored to a module location.",
    [
      'import {posix} from "node:path"; console.log(posix.join("reports","daily.txt"));',
      "reports/daily.txt",
      "daily.txt",
      "reports",
      "undefined",
    ],
    [
      ["Argument", "An input supplied when launching the process"],
      ["Relative path", "A path interpreted from a working directory"],
      ["Path utility", "A function applying platform-specific path rules"],
    ],
    [
      "Choose explicit POSIX path rules",
      "Join directory and filename",
      "Inspect the resulting path",
    ],
    [
      "Does path joining alone prove a user path is allowed?",
      "No, authorization and containment still need checks",
      "Yes, any joined path is safe",
      "Only for text files",
      "The explicit POSIX join produces reports/daily.txt without relying on the host separator.",
    ],
    [
      [
        "Read the first application argument with a fallback.",
        'const name=process.argv[2]??"report";',
        [
          "Validate it before use",
          "Understand argv includes runtime and script entries",
        ],
      ],
      [
        "Inspect a filename's extension.",
        'import {extname} from "node:path"; console.log(extname("report.csv"));',
        ["Extension is not a content-validation guarantee", "Expect .csv"],
      ],
    ],
    [
      "Use a route card with an explicit starting location",
      "A report file is named relative to a chosen directory.",
      [
        [
          "State the starting location.",
          "Relative paths need a working-directory context.",
        ],
        [
          "Apply the intended path rules.",
          "A platform-aware utility combines parts.",
        ],
        [
          "Check the allowed destination.",
          "Formatting a path is separate from authorizing it.",
        ],
      ],
      "Explain path construction, working directories and validation with a route card.",
    ],
  ),
  unit(
    "event-loop",
    "Event loop, timers & scheduling",
    "Advanced",
    "JavaScript callbacks run through the runtime's scheduling mechanisms. A timer delay is a minimum threshold rather than a precise execution deadline. Long synchronous CPU work can delay unrelated callbacks. Distinguish promise microtasks, timers and I/O, and avoid depending on unspecified ordering between unrelated I/O operations.",
    [
      'console.log("start"); await new Promise(resolve=>setTimeout(resolve,0)); console.log("later");',
      "start\nlater",
      "later\nstart",
      "start",
      "later",
    ],
    [
      ["Event loop", "Coordinates callbacks with asynchronous runtime work"],
      [
        "Timer threshold",
        "The earliest time at which a timer becomes eligible",
      ],
      ["Blocking work", "Synchronous work that delays other callbacks"],
    ],
    [
      "Run the initial synchronous statement",
      "Wait for the timer-backed promise",
      "Resume the awaiting flow",
    ],
    [
      "Does a zero-delay timer run before the current synchronous statement?",
      "No, the current statement runs first",
      "Yes, always",
      "Only at startup",
      "The awaited sequence explicitly prints start before later; the timer is not a precise timing guarantee.",
    ],
    [
      [
        "Pause one async flow before displaying Ready.",
        'await new Promise(resolve=>setTimeout(resolve,10)); console.log("Ready");',
        [
          "Use ESM or an async function",
          "Do not describe ten milliseconds as an exact deadline",
        ],
      ],
      [
        "Keep a calculation out of an endlessly blocking loop.",
        "function sum(values){return values.reduce((total,n)=>total+n,0);}",
        ["Bound the input workload", "Consider workers for heavy CPU tasks"],
      ],
    ],
    [
      "A desk schedules follow-up work",
      "The desk handles start now and a scheduled follow-up later.",
      [
        [
          "Finish the current instruction.",
          "Synchronous JavaScript runs before this awaited continuation.",
        ],
        [
          "Wait for the eligible follow-up.",
          "Timer callbacks depend on scheduling availability.",
        ],
        [
          "Resume the requested flow.",
          "Await continues when its promise resolves.",
        ],
      ],
      "Explain why a timer threshold is not an exact delivery deadline.",
    ],
  ),
  unit(
    "error-contracts",
    "Error propagation & recovery contracts",
    "Intermediate",
    "Async operations can reject; await propagates that rejection unless handled. Preserve a meaningful error cause or explicit failure result at service boundaries. Process-level failure hooks are not a general strategy for safely continuing after unknown corruption. Decide which failures are recoverable and test both paths.",
    [
      'async function load(){throw new Error("Unavailable");} try {await load();} catch(error){console.log(error.message);}',
      "Unavailable",
      "Success",
      "undefined",
      "Nothing",
    ],
    [
      ["Rejection", "A promise completing with failure"],
      ["Recovery boundary", "The caller able to handle or report a failure"],
      ["Error contract", "The documented failure behavior of an operation"],
    ],
    [
      "Await the operation",
      "Handle the rejection at a useful boundary",
      "Return or report an explicit failure outcome",
    ],
    [
      "Should a failed file read silently look like valid empty data?",
      "No, keep failure distinct from an empty result",
      "Yes, always",
      "Only for JSON",
      "The example handles a rejected operation and reports Unavailable.",
    ],
    [
      [
        "Wrap a failure with a cause.",
        'try {await read();} catch(cause){throw new Error("Report load failed",{cause});}',
        ["Define read separately", "Keep the underlying diagnostic cause"],
      ],
      [
        "Return a documented result shape.",
        "async function attempt(work){try{return {ok:true,value:await work()};}catch(error){return {ok:false,error};}}",
        [
          "Callers must inspect ok",
          "Do not treat failure as an ordinary value",
        ],
      ],
    ],
    [
      "Keep a missing delivery distinct from an empty box",
      "A desk either receives a valid empty report or receives no report because delivery failed.",
      [
        [
          "Observe the failed delivery.",
          "A rejection indicates an operation failure.",
        ],
        [
          "Route it to the responsible desk.",
          "A recovery boundary handles that outcome.",
        ],
        [
          "Report failure explicitly.",
          "The caller can distinguish absence due to failure from valid empty data.",
        ],
      ],
      "Explain why empty data and failed loading need different outcomes.",
    ],
  ),
  unit(
    "testing",
    "Node test runner & assertions",
    "Intermediate",
    "The built-in test runner executes test cases while assertions compare behavior with requirements. Keep fixtures independent, control asynchronous completion and clean up temporary resources. Test invalid inputs and boundaries rather than only a happy path. A test runner does not replace deployment or integration verification.",
    [
      'import assert from "node:assert/strict"; const total=values=>values.reduce((sum,n)=>sum+n,0); assert.equal(total([]),0); console.log("Passed");',
      "Passed",
      "Failed",
      "0",
      "Nothing",
    ],
    [
      ["Assertion", "Checks an observed value against a requirement"],
      ["Fixture", "Controlled input or setup for a test"],
      ["Test isolation", "Keeping one test's state from affecting another"],
    ],
    [
      "Prepare the empty input fixture",
      "Assert the required zero total",
      "Report the successful check",
    ],
    [
      "Why isolate test data?",
      "To avoid results depending on another test's state",
      "To remove all edge cases",
      "To skip async work",
      "The explicit initial accumulator makes the empty total zero, and the assertion passes.",
    ],
    [
      [
        "Test the empty total with node:test.",
        'import test from "node:test"; import assert from "node:assert/strict"; test("empty total",()=>assert.equal(total([]),0));',
        ["Provide the total function", "Run with the Node test runner"],
      ],
      [
        "Test an async rejection.",
        'await assert.rejects(async()=>{throw new Error("invalid");},/invalid/);',
        ["Await the assertion", "Verify the intended failure"],
      ],
    ],
    [
      "Check one report recipe with controlled records",
      "An empty report should have total zero.",
      [
        [
          "Prepare the intended empty fixture.",
          "The test supplies a known input.",
        ],
        [
          "Compare with the contract.",
          "The assertion checks the expected zero.",
        ],
        [
          "Keep the next check independent.",
          "Isolated state improves reliable diagnosis.",
        ],
      ],
      "Explain fixtures, assertions and test isolation using a report recipe.",
    ],
  ),
  unit(
    "workers",
    "Worker threads & CPU-bound tasks",
    "Advanced",
    "Worker threads can run CPU-heavy JavaScript away from the main event loop. They communicate through messages or carefully controlled shared memory. Starting workers has overhead; use a bounded pool for repeated workloads. Await completion and handle worker failures and shutdown explicitly.",
    [
      `import {Worker} from "node:worker_threads"; const source='import {parentPort} from "node:worker_threads"; parentPort.postMessage(3+4);'; const worker=new Worker(new URL("data:text/javascript,"+encodeURIComponent(source))); const result=await new Promise((resolve,reject)=>{worker.once("message",resolve);worker.once("error",reject);}); console.log(result);`,
      "7",
      "3",
      "4",
      "Nothing",
    ],
    [
      ["Worker", "A separate thread executing JavaScript work"],
      ["Message", "Data transferred through a communication channel"],
      ["Pool", "A bounded set of reusable workers"],
    ],
    [
      "Start the worker with trusted code",
      "Receive its completed result",
      "Handle lifecycle completion",
    ],
    [
      "Are workers required for every ordinary asynchronous file read?",
      "No, they are mainly useful for appropriate CPU workloads",
      "Yes, all I/O needs one",
      "Only for empty files",
      "The trusted worker fixture computes three plus four and sends seven.",
    ],
    [
      [
        "Send a task message to an existing worker.",
        "worker.postMessage({kind:'sum',values:[3,4]});",
        ["Validate messages on receipt", "Bound workload and queue size"],
      ],
      [
        "Handle a worker error.",
        'worker.once("error",error=>{console.error(error.message);});',
        [
          "Define the caller's failure result too",
          "Do not silently lose a task",
        ],
      ],
    ],
    [
      "A separate calculation desk returns a result",
      "A heavy calculation is delegated to another desk.",
      [
        ["Assign the bounded task.", "A worker receives isolated work."],
        [
          "Receive its result message.",
          "Messages communicate completion data.",
        ],
        [
          "Handle failures and close the desk.",
          "The caller owns the worker lifecycle.",
        ],
      ],
      "Explain why CPU work can benefit from workers while ordinary async I/O may not.",
    ],
  ),
  unit(
    "child-processes",
    "Child processes & argument boundaries",
    "Advanced",
    "Child processes run separate programs. Prefer explicit executable and argument arrays when a shell is unnecessary; shell interpolation mixes data with command syntax. Apply time, output and resource bounds and inspect exit status. Never treat untrusted input as permission to run arbitrary programs.",
    [
      'import {execFileSync} from "node:child_process"; const out=execFileSync(process.execPath,["-e","console.log(7)"],{encoding:"utf8",timeout:1000}); console.log(out.trim());',
      "7",
      "0",
      "node",
      "Nothing",
    ],
    [
      ["Executable", "The selected program to run"],
      [
        "Argument array",
        "Separate data arguments supplied without shell composition",
      ],
      ["Exit status", "An indicator of the child program's completion outcome"],
    ],
    [
      "Choose the trusted executable",
      "Pass fixed arguments separately",
      "Check and read the bounded result",
    ],
    [
      "Should arbitrary input be interpolated into a shell command?",
      "No, keep command selection and data boundaries explicit",
      "Yes, quoting is never needed",
      "Only for filenames",
      "The fixed child program prints seven; the example has a one-second timeout.",
    ],
    [
      [
        "Run a fixed Node command with a timeout.",
        'const out=execFileSync(process.execPath,["-e","console.log(3+4)"],{encoding:"utf8",timeout:1000});',
        ["Import execFileSync", "Keep supplied code trusted"],
      ],
      [
        "Specify a bounded output buffer for a fixed command.",
        'const out=execFileSync(process.execPath,["-v"],{encoding:"utf8",timeout:1000,maxBuffer:4096});',
        ["Inspect failures", "Do not construct a shell string from user data"],
      ],
    ],
    [
      "Give a worker an executable and a separate task card",
      "A supervisor chooses a trusted program and fixed task arguments.",
      [
        [
          "Choose the approved program.",
          "The executable is separate from arbitrary user data.",
        ],
        [
          "Pass the task card separately.",
          "Argument boundaries avoid unnecessary shell parsing.",
        ],
        [
          "Inspect its completion.",
          "Exit status, timeout and output limits belong to the caller.",
        ],
      ],
      "Explain the difference between arguments as data and a composed shell command.",
    ],
  ),
  unit(
    "databases",
    "Database access & parameterized queries",
    "Advanced",
    "A database stores state independently of one request. Use parameterized queries for values, appropriate transactions for related changes and a deliberate connection lifecycle. Validate business rules and handle database failure. This built-in SQLite example is a local Node exercise, not a PostgreSQL connection or a product database integration.",
    [
      'import {DatabaseSync} from "node:sqlite"; const db=new DatabaseSync(":memory:"); db.exec("CREATE TABLE stock(name TEXT,quantity INTEGER)"); db.prepare("INSERT INTO stock VALUES (?,?)").run("pen",3); console.log(db.prepare("SELECT quantity FROM stock WHERE name=?").get("pen").quantity); db.close();',
      "3",
      "pen",
      "1",
      "0",
    ],
    [
      ["Parameter", "A value bound separately from SQL text"],
      ["Connection", "The program's interface to a database"],
      ["Transaction", "A group of changes with a defined commit boundary"],
    ],
    [
      "Open and prepare the database",
      "Bind the values to a statement",
      "Read the result and close the resource",
    ],
    [
      "Why bind user values as parameters?",
      "To separate values from SQL syntax",
      "To make every query return zero",
      "To avoid all database constraints",
      "The bound pen entry stores quantity three and is retrieved by a separately bound name.",
    ],
    [
      [
        "Query an existing score by a bound identifier.",
        'const row=db.prepare("SELECT score FROM results WHERE id=?").get(id);',
        [
          "Handle no matching row",
          "Do not concatenate the identifier into SQL",
        ],
      ],
      [
        "Close a locally owned connection after its work.",
        "try { performWork(db); } finally { db.close(); }",
        ["Handle work failures", "Define connection ownership clearly"],
      ],
    ],
    [
      "A register accepts values through labelled fields",
      "The register stores a product label and a quantity.",
      [
        [
          "Prepare the register structure.",
          "The schema defines stored fields.",
        ],
        [
          "Supply values separately.",
          "Parameters are data rather than SQL instructions.",
        ],
        [
          "Look up the product and close the register.",
          "Querying and connection cleanup have explicit lifetimes.",
        ],
      ],
      "Explain persistence, bound values and connection ownership with a register.",
    ],
  ),
  unit(
    "shutdown",
    "Graceful shutdown & resource lifecycle",
    "Advanced",
    "A service should stop accepting work, finish or cancel outstanding work within a deadline, then close resources. Cleanup order follows ownership dependencies. Signals are notifications, not proof all work is already finished. Keep shutdown idempotent and ensure a bounded forced-stop path when completion cannot be obtained.",
    [
      "let accepting=true; let open=true; async function stop(){accepting=false; open=false;} await stop(); console.log(accepting || open);",
      "false",
      "true",
      "undefined",
      "0",
    ],
    [
      [
        "Graceful shutdown",
        "A bounded sequence finishing work and closing resources",
      ],
      [
        "Idempotent",
        "Safe to repeat without creating inconsistent extra effects",
      ],
      ["Deadline", "A maximum allowed wait before a fallback stop"],
    ],
    [
      "Stop accepting new work",
      "Finish or bound outstanding work",
      "Close owned resources",
    ],
    [
      "Should shutdown wait forever for a stuck request?",
      "No, define a deadline and fallback",
      "Yes, every service must wait forever",
      "Only if its filename is short",
      "The model closes both acceptance and its resource state, so neither remains open.",
    ],
    [
      [
        "Stop a listening server with an explicit completion promise.",
        "await new Promise((resolve,reject)=>server.close(error=>error?reject(error):resolve()));",
        [
          "Define a deadline around real shutdown",
          "Review keep-alive and active connection behavior",
        ],
      ],
      [
        "Keep repeated stop requests from starting duplicate cleanup.",
        "let stopping; function stopOnce(){return stopping ??= closeResources();}",
        ["Define closeResources", "Handle rejection and fallback policy"],
      ],
    ],
    [
      "Close a café after completing admitted orders",
      "The café stops new orders and finishes existing ones before closing.",
      [
        ["Close the admission desk.", "Stop accepting new work."],
        [
          "Bound the wait for current orders.",
          "A deadline prevents endless shutdown.",
        ],
        [
          "Close the equipment.",
          "Owned resources are released in a deliberate order.",
        ],
      ],
      "Explain graceful shutdown as bounded work completion rather than an immediate exit.",
    ],
  ),
  unit(
    "deployment",
    "Configuration, logging & deployment checks",
    "Advanced",
    "Deployment connects code, runtime, configuration and operational expectations. Validate required settings at startup, keep secrets out of logs and report useful structured events. Health checks should distinguish readiness from process liveness where appropriate. Pin dependencies, define rollback procedures and test the deployment environment rather than assuming local success proves production readiness.",
    [
      "const config={port:3000}; const valid=Number.isInteger(config.port)&&config.port>=1&&config.port<=65535; console.log(valid);",
      "true",
      "false",
      "3000",
      "undefined",
    ],
    [
      ["Configuration", "Environment-specific values selected for the service"],
      ["Readiness", "Whether the service can accept its intended work"],
      ["Structured log", "An event recorded with named fields"],
    ],
    [
      "Load the intended settings",
      "Validate their supported range",
      "Report readiness only after required setup",
    ],
    [
      "Should a secret token be logged for easier debugging?",
      "No, log useful context without exposing it",
      "Yes, always",
      "Only at startup",
      "The sample port passes the explicit supported range check; a real service also validates its required dependencies.",
    ],
    [
      [
        "Validate a configured port from environment text.",
        'const port=Number(process.env.PORT??3000); if(!Number.isInteger(port)||port<1||port>65535) throw new Error("port");',
        [
          "Reject malformed or out-of-range settings",
          "Do not expose secret values",
        ],
      ],
      [
        "Record a useful request event without credentials.",
        'console.log(JSON.stringify({event:"request.complete",status:200,durationMs:12}));',
        ["Keep fields intentional", "Exclude tokens and sensitive body data"],
      ],
    ],
    [
      "Check a shop is ready before opening",
      "The service has settings, dependencies and an opening checklist.",
      [
        [
          "Validate the settings.",
          "Configuration needs explicit startup checks.",
        ],
        [
          "Confirm the service can do its job.",
          "Readiness is more than a running process.",
        ],
        [
          "Record useful operational events.",
          "Logs explain behavior without exposing secrets.",
        ],
      ],
      "Explain the difference between local execution, readiness and deployment verification.",
    ],
  ),
  unit(
    "project-cli",
    "Project: reusable report CLI",
    "Projects",
    "A command-line report tool parses arguments, validates data, calculates a summary and chooses a clear success or failure exit. Keep parsing and I/O outside the reusable calculation. For real files use checked paths, encodings and bounded input. The example calculates from a fixed fixture so its result is deterministic.",
    [
      'const values=[3,4,5]; function total(items){if(!items.every(Number.isFinite)) throw new Error("values"); return items.reduce((sum,n)=>sum+n,0);} console.log(total(values));',
      "12",
      "3",
      "9",
      "0",
    ],
    [
      ["CLI", "An application controlled by command-line arguments"],
      [
        "Pure calculation",
        "Reusable logic separated from process and file effects",
      ],
      ["Exit code", "A status indicating command success or failure"],
    ],
    [
      "Validate the parsed values",
      "Run the reusable total",
      "Present the result with a defined outcome",
    ],
    [
      "Where should the reusable total depend on process.argv?",
      "Nowhere; parse arguments outside it",
      "Inside every addition",
      "Only when the array is empty",
      "The valid fixture totals twelve; separating parsing makes this calculation testable.",
    ],
    [
      [
        "Parse and validate argument numbers before calculating.",
        'const values=process.argv.slice(2).map(Number); if(!values.every(Number.isFinite)) throw new Error("arguments");',
        ["Define empty-input behavior", "Reject invalid numeric text"],
      ],
      [
        "Signal a failed command without hiding the error outcome.",
        'console.error("Invalid arguments"); process.exitCode=1;',
        ["Use a nonzero failure status", "Allow owned resources to close"],
      ],
    ],
    [
      "A report desk accepts a task card",
      "The card supplies values three, four and five.",
      [
        [
          "Check the task inputs.",
          "Parsing and validation happen at the CLI boundary.",
        ],
        ["Use the reusable calculator.", "Pure logic totals twelve."],
        [
          "Return a clear completion status.",
          "The caller can distinguish success from failure.",
        ],
      ],
      "Describe the command's argument, calculation and exit-status responsibilities.",
    ],
  ),
  unit(
    "project-service",
    "Project: bounded HTTP report service",
    "Projects",
    "Build a small HTTP response around a reusable calculation with explicit method and route handling. Apply request-size and time limits when accepting data, validate the schema and preserve meaningful errors. Separate persistent data from request state. This worked service uses a fixed fixture and makes no authentication or production-deployment claim.",
    [
      'import {createServer} from "node:http"; const server=createServer((req,res)=>{if(req.method!=="GET"||req.url!=="/total"){res.writeHead(404);res.end();return;}res.setHeader("Content-Type","application/json");res.end(JSON.stringify({total:[3,4].reduce((a,b)=>a+b,0)}));}); server.listen(3000);',
      '{"total":7}',
      '{"total":3}',
      "404",
      "Nothing",
    ],
    [
      ["Route boundary", "A method and path selecting the intended operation"],
      [
        "JSON response",
        "A response body with an explicit structured data format",
      ],
      ["Request limit", "A bound on accepted work or data"],
    ],
    [
      "Match the intended GET route",
      "Calculate the fixture total",
      "Return the JSON response",
    ],
    [
      "Should all request paths silently return the same operation?",
      "No, define method and route behavior",
      "Yes, that validates input",
      "Only without a database",
      "A GET /total request receives a JSON body whose total is seven.",
    ],
    [
      [
        "Factor the total into a reusable function.",
        "const total=values=>values.reduce((sum,n)=>sum+n,0);",
        [
          "Document validated-input expectations",
          "Test empty and ordinary inputs",
        ],
      ],
      [
        "Set an explicit JSON response header.",
        'res.setHeader("Content-Type","application/json"); res.end(JSON.stringify({total:7}));',
        [
          "Use the intended response contract",
          "Do not confuse response formatting with validation",
        ],
      ],
    ],
    [
      "One service desk exposes a report operation",
      "A caller requests the total report from its designated endpoint.",
      [
        [
          "Check which service was requested.",
          "Method and path determine routing.",
        ],
        ["Calculate the known report.", "Reusable logic produces the total."],
        [
          "Package the result as JSON.",
          "The response contract separates service data from presentation.",
        ],
      ],
      "Explain the service boundary and the remaining requirements before production use.",
    ],
  ),
];
nodeAdditions.at(-1)!.predictionPrompt =
  "Assume the server starts successfully and a client sends GET /total. What response body is returned?";
