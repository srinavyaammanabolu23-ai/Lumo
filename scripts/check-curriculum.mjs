import { spawnSync } from "node:child_process";
import { lessons } from "../src/modules/curriculum/content.ts";

// Authoring check only. The web app never executes submitted learner code.
const python = process.argv[2] ?? "python";
const program = String.raw`
import contextlib, io, json, os, sys, tempfile
lessons = json.load(sys.stdin)
for lesson in lessons:
    compile(lesson['code'], lesson['slug'], 'exec')
    for i, task in enumerate(lesson['coding']):
        compile(task['solution'], lesson['slug'] + '-solution-' + str(i), 'exec')
    output = io.StringIO()
    with tempfile.TemporaryDirectory() as directory:
        previous = os.getcwd()
        try:
            os.chdir(directory)
            with contextlib.redirect_stdout(output):
                exec(lesson['code'], {})
            if lesson['slug'] == 'files':
                with open('note.txt', encoding='utf-8') as file:
                    assert file.read() == 'Hello'
            else:
                actual = output.getvalue().strip()
                assert actual == lesson['output'], (lesson['slug'], actual, lesson['output'])
        finally:
            os.chdir(previous)
print(f"Verified {len(lessons)} authored examples and {len(lessons) * 2} coding-solution syntax checks.")
`;
const result = spawnSync(python, ["-c", program], {
  input: JSON.stringify(lessons),
  encoding: "utf8",
  windowsHide: true,
  timeout: 15000,
});
if (result.error) throw result.error;
process.stdout.write(result.stdout);
process.stderr.write(result.stderr);
process.exitCode = result.status ?? 1;
