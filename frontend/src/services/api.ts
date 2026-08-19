import axios from 'axios';
import { Task, CreateTaskInput, UpdateTaskInput, ApiResponse, FilterStatus } from '../types/task';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const taskApi = {
  /**
   * Fetch all tasks with optional search and filter
   */
  async getTasks(search?: string, status: FilterStatus = 'all'): Promise<Task[]> {
    const params: Record<string, string> = {};
    if (search && search.trim()) {
      params.search = search.trim();
    }
    if (status && status !== 'all') {
      params.status = status;
    }

    const response = await api.get<ApiResponse<Task[]>>('/tasks', { params });
    return response.data.data;
  },

  /**
   * Fetch single task by ID
   */
  async getTaskById(id: number): Promise<Task> {
    const response = await api.get<ApiResponse<Task>>(`/tasks/${id}`);
    return response.data.data;
  },

  /**
   * Create a new task
   */
  async createTask(data: CreateTaskInput): Promise<Task> {
    const response = await api.post<ApiResponse<Task>>('/tasks', data);
    return response.data.data;
  },

  /**
   * Update task details (title, description)
   */
  async updateTask(id: number, data: UpdateTaskInput): Promise<Task> {
    const response = await api.put<ApiResponse<Task>>(`/tasks/${id}`, data);
    return response.data.data;
  },

  /**
   * Toggle task completion status
   */
  async toggleTaskStatus(id: number, completed?: boolean): Promise<Task> {
    const response = await api.patch<ApiResponse<Task>>(`/tasks/${id}/toggle`, { completed });
    return response.data.data;
  },

  /**
   * Delete a task by ID
   */
  async deleteTask(id: number): Promise<void> {
    await api.delete<ApiResponse<null>>(`/tasks/${id}`);
  },

  /**
   * Check backend health
   */
  async checkHealth(): Promise<boolean> {
    try {
      const response = await api.get('/health');
      return response.status === 200;
    } catch {
      return false;
    }
  },
};

export default api;
