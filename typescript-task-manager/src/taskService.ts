import { Task, TaskStatus } from "./types";

let tasks: Task[] = [];

export function addTask(title: string): Task {
  const task: Task = {
    id: Date.now(),
    title: title,
    status: "pending",
    createdAt: new Date()
  };

  tasks.push(task);
  return task;
}

export function getTasks(): Task[] {
  return tasks;
}

export function completeTask(id: number): boolean {
  const task = tasks.find(task => task.id === id);
  if (!task) {
    return false;
  }
  task.status = "completed";

  return true;
}

export function deleteTask(id: number): boolean {
  const initialLength = tasks.length;

  tasks = tasks.filter(task => task.id !== id);

  return tasks.length < initialLength;
}
