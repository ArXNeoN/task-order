export function planTasks(input) {
  const tasks = new Map();
  for (const [index, line] of input.split(/\r?\n/).entries()) {
    if (!line.trim()) continue;
    const match = /^([^:,]+):([^:]*)$/.exec(line);
    if (!match || !match[1].trim()) throw new Error(`Line ${index + 1}: use Task: prerequisite, prerequisite.`);
    const [, label, list] = match;
    const name = label.trim();
    if (tasks.has(name)) throw new Error(`Duplicate task: ${name}.`);
    const dependencies = list.trim() ? list.split(",").map((item) => item.trim()) : [];
    if (dependencies.includes("")) throw new Error(`Line ${index + 1}: remove the empty prerequisite.`);
    tasks.set(name, { dependencies: new Set(dependencies), dependents: [], remaining: 0 });
  }
  if (!tasks.size) throw new Error("Enter at least one task.");

  let ready = [];
  for (const [name, task] of tasks) {
    task.remaining = task.dependencies.size;
    if (!task.remaining) ready.push(name);
    for (const dependency of task.dependencies) {
      if (!tasks.has(dependency)) throw new Error(`${name} requires an undefined task: ${dependency}.`);
      tasks.get(dependency).dependents.push(name);
    }
  }

  const stages = [];
  while (ready.length) {
    stages.push(ready);
    const next = [];
    for (const name of ready) {
      for (const dependent of tasks.get(name).dependents) {
        if (--tasks.get(dependent).remaining === 0) next.push(dependent);
      }
    }
    ready = next;
  }

  const blocked = [...tasks].filter(([, task]) => task.remaining > 0).map(([name]) => name);
  return { stages, blocked };
}
