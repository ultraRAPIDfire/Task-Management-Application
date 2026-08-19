import { Request, Response, NextFunction } from 'express';
import { taskService } from '../services/task.service.js';
import { TaskFilterQuery } from '../types/task.types.js';

export class TaskController {
  /**
   * GET /api/tasks
   */
  async getTasks(req: Request, res: Response, next: NextFunction) {
    try {
      const filters: TaskFilterQuery = {
        search: typeof req.query.search === 'string' ? req.query.search : undefined,
        status: (req.query.status as any) || 'all',
      };

      const tasks = await taskService.getAllTasks(filters);
      res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/tasks/:id
   */
  async getTaskById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      const task = await taskService.getTaskById(id);

      if (!task) {
        return res.status(404).json({
          success: false,
          message: `Task with ID ${id} not found`,
        });
      }

      res.status(200).json({
        success: true,
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/tasks
   */
  async createTask(req: Request, res: Response, next: NextFunction) {
    try {
      const { title, description } = req.body;
      const task = await taskService.createTask({ title, description });

      res.status(201).json({
        success: true,
        message: 'Task created successfully',
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/tasks/:id
   */
  async updateTask(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      const { title, description } = req.body;

      const updatedTask = await taskService.updateTask(id, { title, description });

      if (!updatedTask) {
        return res.status(404).json({
          success: false,
          message: `Task with ID ${id} not found`,
        });
      }

      res.status(200).json({
        success: true,
        message: 'Task updated successfully',
        data: updatedTask,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/tasks/:id/toggle
   */
  async toggleTaskStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      const completed = typeof req.body.completed === 'boolean' ? req.body.completed : undefined;

      const updatedTask = await taskService.toggleTaskStatus(id, completed);

      if (!updatedTask) {
        return res.status(404).json({
          success: false,
          message: `Task with ID ${id} not found`,
        });
      }

      res.status(200).json({
        success: true,
        message: `Task marked as ${updatedTask.completed ? 'completed' : 'incomplete'}`,
        data: updatedTask,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /api/tasks/:id
   */
  async deleteTask(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      const deletedTask = await taskService.deleteTask(id);

      if (!deletedTask) {
        return res.status(404).json({
          success: false,
          message: `Task with ID ${id} not found`,
        });
      }

      res.status(200).json({
        success: true,
        message: 'Task deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }
}

export const taskController = new TaskController();
