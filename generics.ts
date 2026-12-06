function identity<T>(value: T): T {
  return value;
}

const name = identity<string>("Sanju");
const age = identity<number>(25);

console.log(name);
console.log(age);


const first = identity("Javascript");
const second =identity(100);


function getFirstElement<T>(items: T[]): T | undefined {
  return items[0];
}

const firstNumber = getFirstElement([10, 20, 30]);
const firstName =getFirstElement(["HTML", "CSS", "Javascript"]);

console.log(firstNumber);
console.log(firstName)

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

function findById<T extends { id: number }>(
  items: T[],
  id: number
): T | undefined {
  return items.find(item => item.id === id);
}


function getLastElement<T>(items: T[]): T | undefined {
  if (items.length === 0) {
    return undefined;
  }
  return items[items.length - 1];
}
