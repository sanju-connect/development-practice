function identity<T>(value: T): T {
  return value;
}

const naam = identity<string>("Sanju");
const age = identity<number>(25);

console.log(naam);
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

function findByI<T extends { id: number }>(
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

const Tasks: Task[] = [
  { id: 1, title: "Learn Typescript", completed: false},
  { id: 2, title: "Leatn React", completed: true}
];

function findById<T extends { id: number}>(
  items: T[],
  id: number
): T | undefined {
  return items.find(item => item.id === id);
}

const result = findById(Tasks, 2);

console.log(result);


function getProperty<T, K extends keyof T>(
  object: T,
  key: K
): T[K] {
  return object[key];
}

const studentt = {
  id: 101,
  name: "Sanju",
  course: "BCA"
};

console.log(getProperty(student, "name"));
console.log(getProperty(student, "course"));
console.log(getProperty(student, "id"));

type Person = {
  name: string;
};

type Student = Person & {
  course: string;
};

const student: Student = {
  name: "Sanju",
  course: "BCA"
};


type UpdateTask = Partial<Task>;

const update: UpdateTask = {
  title: "Learn React"
};

type TaskPreview = Pick<Task, "id" | "title">;

type NewTask = Omit<Task, "id">;

type ReadonlyTask = Readonly<Task>;

interface user {
  id: number;
  name: string;
  email: string;
  age: number;
}

type UserPreview = Pick<user, "id" | "name">;

type CreateUser = Omit<user, "id">;

type UpdateUser = Partial<user>;


