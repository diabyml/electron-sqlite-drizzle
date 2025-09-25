export type Priority = "low" | "medium" | "high";

export interface TodoFormData {
  title: string;
  description: string;
  dueDate?: string;
  priority: Priority;
  category: string;
}
