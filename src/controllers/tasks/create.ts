import { CreatedTaskSchema } from "#schemas/tasks.js";
import { tasksService } from "#services/tasks.js";
import { FastifyReply, FastifyRequest } from "fastify";
import { StatusCodes } from "http-status-codes";
import z from "zod";

const schema = z.object({
  name: z.string().min(3),
}) satisfies z.ZodType<CreatedTaskSchema>;

async function controller(req: FastifyRequest, reply: FastifyReply) {
  const data = schema.parse(req.body);

  const newTask = await tasksService.create(data);

  return reply.status(StatusCodes.CREATED).send({
    message: "A new task has been created!",
    task: newTask,
  });
}

export { controller as createTaskController };
