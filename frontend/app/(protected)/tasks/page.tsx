'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import TaskCard from '@/components/tasks/task-card';
import TaskForm from '@/components/tasks/task-form';
import Modal from '@/components/ui/modal';
import Dialog from '@/components/ui/dialog';
import EmptyState from '@/components/tasks/empty-state';
import { Task } from '@/types';
import { Plus } from 'lucide-react';
import { api } from '@/lib/api';

export default function TasksPage() {
  const { toastSuccess, toastError } = useToast();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load tasks from API
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const fetchedTasks = await api.getTasks();
        setTasks(fetchedTasks);
      } catch (error) {
        console.error('Failed to fetch tasks:', error);
        toastError('Failed to load tasks');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const handleAddTask = async (taskData: Omit<Task, 'id' | 'created_at' | 'user_id'>) => {
    // Optimistic update: add task to UI immediately
    const tempId = `temp-${Date.now()}`;
    const tempTask: Task = {
      id: tempId,
      ...taskData,
      completed: false,
      created_at: new Date().toISOString(),
      user_id: 'user1', // In real app, this would come from session
    };

    setTasks([...tasks, tempTask]);
    setIsAddModalOpen(false);
    toastSuccess('Task added successfully!');

    try {
      const newTask = await api.createTask(taskData);
      // Replace the temporary task with the one from the server
      setTasks(tasks.map(t => t.id === tempId ? newTask : t));
    } catch (error) {
      // Remove the temporary task if the API call fails
      setTasks(tasks.filter(t => t.id !== tempId));
      console.error('Failed to add task:', error);
      toastError('Failed to add task');
    }
  };

  const handleUpdateTask = async (updatedTask: Partial<Task>) => {
    if (!editingTask) return;

    // Optimistic update: update task in UI immediately
    setTasks(
      tasks.map((task) =>
        task.id === editingTask.id ? { ...task, ...updatedTask } : task
      )
    );
    setEditingTask(null);
    toastSuccess('Task updated successfully!');

    try {
      const updated = await api.updateTask(editingTask.id, updatedTask);
      // Update with server response in case anything changed
      setTasks(
        tasks.map((task) =>
          task.id === editingTask.id ? updated : task
        )
      );
    } catch (error) {
      // Rollback if the API call fails
      setTasks(
        tasks.map((task) =>
          task.id === editingTask.id ? { ...task, ...editingTask } : task
        )
      );
      console.error('Failed to update task:', error);
      toastError('Failed to update task');
    }
  };

  const handleToggleComplete = async (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    // Optimistic update: update UI immediately
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );

    try {
      const updated = await api.toggleTaskComplete(id, !task.completed);
      // Update with server response in case anything changed
      setTasks(
        tasks.map((task) =>
          task.id === id ? updated : task
        )
      );
    } catch (error) {
      // Rollback if the API call fails
      setTasks(
        tasks.map((task) =>
          task.id === id ? { ...task, completed: task.completed } : task
        )
      );
      console.error('Failed to toggle task completion:', error);
      toastError('Failed to update task');
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
  };

  const handleDeleteTask = async (id: string) => {
    // Optimistic update: remove task from UI immediately
    const deletedTask = tasks.find(t => t.id === id);
    setTasks(tasks.filter((task) => task.id !== id));
    setDeletingTaskId(null);
    toastSuccess('Task deleted successfully!');

    try {
      await api.deleteTask(id);
    } catch (error) {
      // Rollback if the API call fails
      if (deletedTask) {
        setTasks([...tasks, deletedTask]);
      }
      console.error('Failed to delete task:', error);
      toastError('Failed to delete task');
    }
  };

  const handleConfirmDelete = (id: string) => {
    setDeletingTaskId(id);
  };

  const handleCancelDelete = () => {
    setDeletingTaskId(null);
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Tasks</h1>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Task
        </Button>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <p>Loading tasks...</p>
        </div>
      ) : tasks.length === 0 ? (
        <EmptyState
          title="No tasks yet"
          description="Get started by creating your first task."
          actionText="Add Task"
          onActionClick={() => setIsAddModalOpen(true)}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleComplete={handleToggleComplete}
              onEdit={handleEditTask}
              onDelete={handleConfirmDelete}
            />
          ))}
        </div>
      )}

      {/* Add Task Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Task"
      >
        <TaskForm
          onSubmit={handleAddTask}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Edit Task Modal */}
      {editingTask && (
        <Modal
          isOpen={!!editingTask}
          onClose={() => setEditingTask(null)}
          title="Edit Task"
        >
          <TaskForm
            task={editingTask}
            onSubmit={handleUpdateTask}
            onCancel={() => setEditingTask(null)}
          />
        </Modal>
      )}

      {/* Delete Confirmation Dialog */}
      {deletingTaskId && (
        <Dialog
          isOpen={!!deletingTaskId}
          onClose={handleCancelDelete}
          title="Confirm Delete"
          description="Are you sure you want to delete this task? This action cannot be undone."
          confirmText="Delete"
          cancelText="Cancel"
          onConfirm={() => handleDeleteTask(deletingTaskId)}
          variant="destructive"
        />
      )}
    </div>
  );
}