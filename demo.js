import { planTasks } from "./order.js";

const form = document.querySelector("#plan");
const status = document.querySelector("#status");
const stages = document.querySelector("#stages");
const blocked = document.querySelector("#blocked");

function calculate() {
  stages.replaceChildren();
  blocked.hidden = true;
  blocked.textContent = "";
  try {
    const plan = planTasks(form.elements.tasks.value);
    status.textContent = plan.stages.length === 1 ? "1 stage" : `${plan.stages.length} stages`;
    for (const names of plan.stages) {
      const stage = document.createElement("li");
      const list = document.createElement("ul");
      for (const name of names) {
        const task = document.createElement("li");
        task.textContent = name;
        list.append(task);
      }
      stage.append(list);
      stages.append(stage);
    }
    if (plan.blocked.length) {
      blocked.textContent = `Blocked by circular dependencies: ${plan.blocked.join(", ")}.`;
      blocked.hidden = false;
    }
  } catch (error) {
    status.textContent = error.message;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  calculate();
});
form.addEventListener("reset", () => setTimeout(calculate, 0));
calculate();
