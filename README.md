# Task Order

Group tasks into stages by declaring what each task needs first. Tasks in a stage can start together once all earlier stages finish. The calculator runs entirely in the browser.

[Open the browser demo](https://arxneon.github.io/task-order.html)

## Run locally

Run `python -m http.server 8765` from this directory and open `http://localhost:8765/`.

Use `Task:` for a task without prerequisites and `Task: First prerequisite, Second prerequisite` for a dependent task. Names are case-sensitive. Declare each task once, including every prerequisite.

## How it works

`order.js` builds a dependency graph with a count of unmet prerequisites for each task. Each stage contains the tasks whose count has reached zero. Once a stage is scheduled, its tasks reduce the counts of their dependents. If tasks remain when no new stage can start, they are in a cycle or depend on one. Each task and dependency is processed once, so the graph pass takes `O(tasks + dependencies)` time.

## Tests

Run `node --test order.test.mjs` with Node.js 18 or later.
