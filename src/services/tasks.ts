import { db } from "#database/index.js";
import {
  CreatedTaskSchema,
  TaskStatus,
  UpdateTaskSchema,
} from "database/schemas/tasks.js";

async function exists(id: string) {
  return await db.tasks.has(id);
}

async function getTaskById(id: string) {
  return await db.tasks.get(id);
}

async function getAllTasks() {
  const data = await db.tasks.all();
  return data.map(({ value }) => value);
}

async function createTask(data: CreatedTaskSchema) {
  const createdAt = new Date();
  const id = createdAt.getTime().toString();
  const status: TaskStatus = "pending";
  return await db.tasks.set(id, {
    ...data,
    id,
    status,
    createdAt,
  });
}

async function updateTask(id: string, data: UpdateTaskSchema) {
  const task = await getTaskById(id);
  return await db.tasks.set(id, {
    ...task,
    ...data,
  });
}

async function deleteTask(id: string) {
  return await db.tasks.delete(id);
}

export const tasksService = {
  exists,
  getAll: getAllTasks,
  getById: getTaskById,
  create: createTask,
  update: updateTask,
  delete: deleteTask,
};
