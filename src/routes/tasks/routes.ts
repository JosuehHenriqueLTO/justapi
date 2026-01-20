import { createTaskController } from "#controllers/tasks/create.js";
import { deleteTaskController } from "#controllers/tasks/delete.js";
import {
  getAllTasksController,
  getByIdTaskController,
} from "#controllers/tasks/get.js";
import { updateTaskController } from "#controllers/tasks/update.js";
import { defineRoutes } from "#functions/utils.js";

export default defineRoutes((app) => {
  app.get("/", getAllTasksController);
  app.get("/:id", getByIdTaskController);
  app.post("/", createTaskController);
  app.patch("/", updateTaskController);
  app.delete("/:id", deleteTaskController)
});
