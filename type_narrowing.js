function displayValue(value: string | number): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(value.toFixed(2));
  }
}


function findTaskById(id: number): Task | undefined {
  return task.find(tasks => task.id === id);
}

const result = findTaskById(2);

if(result !== undefined) {
  console.log(result.title);
} else {
  console.log("Task not found");
}

