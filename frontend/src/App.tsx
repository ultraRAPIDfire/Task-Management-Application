import React, { useState, useEffect, useCallback } from 'react';
import { Task, FilterStatus, CreateTaskInput, UpdateTaskInput } from './types/task';
import { taskApi } from './services/api';
import { Header } from './components/Header';
import { TaskStats } from './components/TaskStats';
import { TaskSearchBar } from './components/TaskSearchBar';
import { TaskList } from './components/TaskList';
import { TaskModal } from './components/TaskModal';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { ToastContainer, ToastMessage, ToastType } from './components/Toast';

export const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [allTasksForStats, setAllTasksForStats] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);

  // Toast notifications state
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    const newToast: ToastMessage = {
      id: `${Date.now()}-${Math.random()}`,
      message,
      type,
    };
    setToasts((prev) => [...prev, newToast]);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Fetch unfiltered tasks to keep stats accurate
  const fetchAllStats = useCallback(async () => {
    try {
      const all = await taskApi.getTasks();
      setAllTasksForStats(all);
    } catch (err) {
      console.error('Failed to load task stats:', err);
    }
  }, []);

  // Fetch filtered & searched tasks
  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const data = await taskApi.getTasks(searchQuery, filterStatus);
      setTasks(data);
      fetchAllStats();
    } catch (err: any) {
      console.error('Failed to load tasks:', err);
      showToast('Failed to load tasks. Please check your connection.', 'error');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, filterStatus, fetchAllStats, showToast]);

  // Initial load and whenever search/filter changes
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      loadTasks();
    }, 200);

    return () => clearTimeout(debounceTimer);
  }, [loadTasks]);

  // Create or Update Task handler
  const handleSaveTask = async (data: CreateTaskInput | UpdateTaskInput) => {
    if (taskToEdit) {
      const updated = await taskApi.updateTask(taskToEdit.id, data);
      showToast(`Task "${updated.title}" updated successfully!`, 'success');
    } else {
      const created = await taskApi.createTask(data as CreateTaskInput);
      showToast(`Task "${created.title}" created successfully!`, 'success');
    }
    loadTasks();
  };

  // Toggle Task Completion Status (with optimistic UI update)
  const handleToggleStatus = async (task: Task) => {
    const nextStatus = !task.completed;

    // Optimistically update list
    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, completed: nextStatus } : t))
    );
    setAllTasksForStats((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, completed: nextStatus } : t))
    );

    try {
      await taskApi.toggleTaskStatus(task.id, nextStatus);
      showToast(
        `Task marked as ${nextStatus ? 'completed' : 'incomplete'}`,
        'success'
      );
      // Re-fetch to guarantee sync with server filters
      loadTasks();
    } catch (err: any) {
      // Revert optimistic update
      setTasks((prev) =>
        prev.map((t) => (t.id === task.id ? { ...t, completed: task.completed } : t))
      );
      setAllTasksForStats((prev) =>
        prev.map((t) => (t.id === task.id ? { ...t, completed: task.completed } : t))
      );
      showToast('Failed to update task status.', 'error');
    }
  };

  // Delete Task handler
  const handleConfirmDelete = async (id: number) => {
    try {
      await taskApi.deleteTask(id);
      showToast('Task deleted successfully.', 'info');
      loadTasks();
    } catch (err: any) {
      showToast('Failed to delete task.', 'error');
    }
  };

  // Modal triggers
  const openCreateModal = () => {
    setTaskToEdit(null);
    setIsModalOpen(true);
  };

  const openEditModal = (task: Task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const openDeleteModal = (task: Task) => {
    setTaskToDelete(task);
    setIsDeleteModalOpen(true);
  };

  // Compute stats
  const totalTasks = allTasksForStats.length;
  const completedTasks = allTasksForStats.filter((t) => t.completed).length;
  const incompleteTasks = totalTasks - completedTasks;

  return (
    <div className="app-wrapper">
      <Header onOpenCreateModal={openCreateModal} />

      <main className="main-container">
        {/* Overview Stats Badges */}
        <TaskStats
          totalCount={totalTasks}
          completedCount={completedTasks}
          incompleteCount={incompleteTasks}
        />

        {/* Search & Filter Bar */}
        <TaskSearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filterStatus={filterStatus}
          onFilterChange={setFilterStatus}
          totalMatches={tasks.length}
        />

        {/* Task List container */}
        <TaskList
          tasks={tasks}
          loading={loading}
          searchQuery={searchQuery}
          filterStatus={filterStatus}
          onToggleStatus={handleToggleStatus}
          onEdit={openEditModal}
          onDelete={openDeleteModal}
          onOpenCreateModal={openCreateModal}
        />
      </main>

      {/* Create / Edit Modal */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        taskToEdit={taskToEdit}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        task={taskToDelete}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setTaskToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};

export default App;
