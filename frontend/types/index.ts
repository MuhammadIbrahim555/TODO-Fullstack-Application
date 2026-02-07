// Task interface matching Phase I model
export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  created_at: string; // ISO 8601 timestamp
  user_id: string; // For reference only (read-only)
}

export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: string;
}