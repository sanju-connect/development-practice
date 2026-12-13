export interface User {
  id: number;
  name: string;
  email: string;
}

export function displayUser(user: User): void {
  console.log(`Name: ${user.name}`);
  console.log(`Email: ${user.email}`);
}
