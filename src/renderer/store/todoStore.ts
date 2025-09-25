import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  dueDate?: Date;
  priority: "low" | "medium" | "high";
  category?: string;
}

interface TodoStats {
  total: number;
  completed: number;
  pending: number;
}

interface TodoStore {
  todos: Todo[];
  stats: TodoStats; // Add stats to the store
  addTodo: (todo: Omit<Todo, "id" | "createdAt">) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  clearCompleted: () => void;
  getTodosByCategory: (category: string) => Todo[];
  updateStats: () => void; // Method to update stats
}

// Helper function to calculate stats (memoized calculation)
const calculateStats = (todos: Todo[]): TodoStats => {
  const completed = todos.filter((todo) => todo.completed).length;
  const total = todos.length;
  const pending = total - completed;

  return { total, completed, pending };
};

export const useTodoStore = create<TodoStore>()(
  persist(
    (set, get) => ({
      todos: [],
      stats: { total: 0, completed: 0, pending: 0 }, // Initial stats

      addTodo: (todo) =>
        set((state) => {
          const newTodos = [
            ...state.todos,
            {
              ...todo,
              id: Math.random().toString(36).substr(2, 9),
              createdAt: new Date(),
            },
          ];

          return {
            todos: newTodos,
            stats: calculateStats(newTodos),
          };
        }),

      updateTodo: (id, updates) =>
        set((state) => {
          const newTodos = state.todos.map((todo) =>
            todo.id === id ? { ...todo, ...updates } : todo
          );

          return {
            todos: newTodos,
            stats: calculateStats(newTodos),
          };
        }),

      deleteTodo: (id) =>
        set((state) => {
          const newTodos = state.todos.filter((todo) => todo.id !== id);

          return {
            todos: newTodos,
            stats: calculateStats(newTodos),
          };
        }),

      toggleTodo: (id) =>
        set((state) => {
          const newTodos = state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          );

          return {
            todos: newTodos,
            stats: calculateStats(newTodos),
          };
        }),

      clearCompleted: () =>
        set((state) => {
          const newTodos = state.todos.filter((todo) => !todo.completed);

          return {
            todos: newTodos,
            stats: calculateStats(newTodos),
          };
        }),

      getTodosByCategory: (category) => {
        return get().todos.filter((todo) => todo.category === category);
      },

      updateStats: () =>
        set((state) => ({
          stats: calculateStats(state.todos),
        })),
    }),
    {
      name: "todo-storage",
    }
  )
);
