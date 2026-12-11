export interface User {
  id: number;
  name: string;
  email: string;
}

export function displayUser(user: User): void {
  console.log(user.name);
}
