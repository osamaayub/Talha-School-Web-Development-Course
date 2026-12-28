export interface Task {
  id: number;
  title: string;
  done: boolean;
}

// What a client sends to create a task: done is optional
export interface CreateTaskInput {
  title: string;
  done?: boolean;
}

// What a client sends to update a task: every field is optional
export type UpdateTaskInput = Partial<CreateTaskInput>;
