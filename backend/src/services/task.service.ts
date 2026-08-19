import { Prisma } from '@prisma/client';
import prisma from '../config/database.js';
import { CreateTaskDTO, UpdateTaskDTO, TaskFilterQuery } from '../types/task.types.js';

export class TaskService {
  /**
   * Fetch all tasks with optional search query and status filter
   */
  async getAllTasks(filters: TaskFilterQuery = {}) {
    const { search, status = 'all' } = filters;

    const where: Prisma.TaskWhereInput = {};

    // Filter by completion status
    if (status === 'completed') {
      where.completed = true;
    } else if (status === 'incomplete') {
      where.completed = false;
    }

    // Filter by search term across title and description
    if (search && search.trim() !== '') {
      const searchTerm = search.trim();
      where.OR = [
        {
          title: {
            contains: searchTerm,
            mode: 'insensitive',
          },
        },
        {
          description: {
            contains: searchTerm,
            mode: 'insensitive',
          },
        },
      ];
    }

    return prisma.task.findMany({
      where,
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  /**
   * Get single task by ID
   */
  async getTaskById(id: number) {
    return prisma.task.findUnique({
      where: { id },
    });
  }

  /**
   * Create a new task
   */
  async createTask(data: CreateTaskDTO) {
    return prisma.task.create({
      data: {
        title: data.title.trim(),
        description: data.description ? data.description.trim() : null,
        completed: false,
      },
    });
  }

  /**
   * Update task details (title, description)
   */
  async updateTask(id: number, data: UpdateTaskDTO) {
    const existing = await this.getTaskById(id);
    if (!existing) return null;

    const updateData: Prisma.TaskUpdateInput = {};
    if (data.title !== undefined) updateData.title = data.title.trim();
    if (data.description !== undefined) {
      updateData.description = data.description ? data.description.trim() : null;
    }

    return prisma.task.update({
      where: { id },
      data: updateData,
    });
  }

  /**
   * Toggle task completion status
   */
  async toggleTaskStatus(id: number, completed?: boolean) {
    const existing = await this.getTaskById(id);
    if (!existing) return null;

    const newStatus = completed !== undefined ? completed : !existing.completed;

    return prisma.task.update({
      where: { id },
      data: {
        completed: newStatus,
      },
    });
  }

  /**
   * Delete task by ID
   */
  async deleteTask(id: number) {
    const existing = await this.getTaskById(id);
    if (!existing) return null;

    return prisma.task.delete({
      where: { id },
    });
  }
}

export const taskService = new TaskService();
