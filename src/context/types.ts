export interface Task {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  createdAt: number;
}

export interface User {
  username: string;
}