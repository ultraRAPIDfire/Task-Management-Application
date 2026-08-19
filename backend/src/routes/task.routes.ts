import { Router } from 'express';
import { taskController } from '../controllers/task.controller.js';
import {
  createTaskSchema,
  updateTaskSchema,
  taskIdParamSchema,
  validateBody,
  validateParams,
} from '../middlewares/validateRequest.js';

const router = Router();

// GET all tasks (supports ?search=...&status=...)
router.get('/', (req, res, next) => taskController.getTasks(req, res, next));

// GET single task by ID
router.get('/:id', validateParams(taskIdParamSchema), (req, res, next) =>
  taskController.getTaskById(req, res, next)
);

// POST create task
router.post('/', validateBody(createTaskSchema), (req, res, next) =>
  taskController.createTask(req, res, next)
);

// PUT update task details
router.put(
  '/:id',
  validateParams(taskIdParamSchema),
  validateBody(updateTaskSchema),
  (req, res, next) => taskController.updateTask(req, res, next)
);

// PATCH toggle task completion status
router.patch(
  '/:id/toggle',
  validateParams(taskIdParamSchema),
  (req, res, next) => taskController.toggleTaskStatus(req, res, next)
);

// DELETE task
router.delete('/:id', validateParams(taskIdParamSchema), (req, res, next) =>
  taskController.deleteTask(req, res, next)
);

export default router;
