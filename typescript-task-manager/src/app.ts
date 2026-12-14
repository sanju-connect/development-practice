import {
  addTask,
  getTasks,
  completeTask,
  deleteTask
} from "./taskService";

addTask("Learn Typescript");
addTask("Practice Javascript");
addTask("Build a project");

console.log("All Tasks:");
console.log(getTasks());

completeTask(1);

console.log("After Completing Task: ");
console.log(getTasks());

deleteTask(2);

console.log("After Deleting Task: ");
console.log(getTasks());


