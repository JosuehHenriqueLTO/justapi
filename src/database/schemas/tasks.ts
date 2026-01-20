export const taskStatus = ["pending", "progress", "completed"] as const;

export type TaskStatus = (typeof taskStatus)[number];

export interface TaskSchema {
  id: string;
  name: string;
  status: TaskStatus;
  createdAt: string;
}

export type CreatedTaskSchema = Omit<TaskSchema, "id" | "createdAt" | "status">;

export type UpdateTaskSchema = Partial<Omit<TaskSchema, "id" | "createdAt">>;
