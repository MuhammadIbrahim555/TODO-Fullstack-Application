import { Task } from '@/types';

// Base API client for making requests to the backend
class ApiClient {
  private baseUrl: string;

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
  }

  // Helper method to create request options with auth headers
  private getOptions(method: string = 'GET', body?: any): RequestInit {
    const options: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    // Add authorization header if we have a session
    const token = typeof window !== 'undefined' ? localStorage.getItem('auth-token') : null;
    if (token) {
      options.headers = {
        ...options.headers,
        'Authorization': `Bearer ${token}`,
      };
    }

    if (body) {
      options.body = JSON.stringify(body);
    }

    return options;
  }

  // Generic request method
  async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const response = await fetch(url, options);

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(errorData || `HTTP error! status: ${response.status}`);
    }

    // For DELETE requests, there might not be a response body
    if (response.status === 204) {
      return {} as T;
    }

    return response.json();
  }

  // Task-related API methods
  async getTasks(): Promise<Task[]> {
    return this.request<Task[]>('/api/tasks', this.getOptions());
  }

  async createTask(taskData: Omit<Task, 'id' | 'created_at' | 'user_id'>): Promise<Task> {
    return this.request<Task>('/api/tasks', this.getOptions('POST', taskData));
  }

  async updateTask(id: string, taskData: Partial<Task>): Promise<Task> {
    return this.request<Task>(`/api/tasks/${id}`, this.getOptions('PUT', taskData));
  }

  async deleteTask(id: string): Promise<void> {
    await this.request(`/api/tasks/${id}`, this.getOptions('DELETE'));
  }

  async toggleTaskComplete(id: string, completed: boolean): Promise<Task> {
    return this.request<Task>(`/api/tasks/${id}/complete`, this.getOptions('PATCH', { completed }));
  }
}

// Export a singleton instance
export const apiClient = new ApiClient();

// Mock API client for development without backend
export const mockApiClient = {
  async getTasks(): Promise<Task[]> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Return mock data
    return [
      {
        id: '1',
        title: 'Sample Task',
        description: 'This is a sample task to demonstrate the UI',
        completed: false,
        created_at: new Date().toISOString(),
        user_id: 'user1',
      },
      {
        id: '2',
        title: 'Another Task',
        description: 'Another sample task',
        completed: true,
        created_at: new Date().toISOString(),
        user_id: 'user1',
      },
    ];
  },

  async createTask(taskData: Omit<Task, 'id' | 'created_at' | 'user_id'>): Promise<Task> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      id: Date.now().toString(),
      ...taskData,
      completed: false,
      created_at: new Date().toISOString(),
      user_id: 'user1',
    };
  },

  async updateTask(id: string, taskData: Partial<Task>): Promise<Task> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // In a real implementation, we would update the task on the server
    // For mock, we'll just return the updated data with the id
    return {
      id,
      title: taskData.title || 'Updated Task',
      description: taskData.description,
      completed: taskData.completed ?? false,
      created_at: new Date().toISOString(),
      user_id: 'user1',
    };
  },

  async deleteTask(id: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300));
    // In a real implementation, we would delete the task on the server
    // For mock, we just simulate the delay
  },

  async toggleTaskComplete(id: string, completed: boolean): Promise<Task> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // In a real implementation, we would update the task on the server
    // For mock, we'll just return the updated data
    return {
      id,
      title: 'Sample Task',
      description: 'This is a sample task to demonstrate the UI',
      completed,
      created_at: new Date().toISOString(),
      user_id: 'user1',
    };
  },
};

// Determine which client to use based on environment
export const api = process.env.NODE_ENV === 'production' ? apiClient : mockApiClient;