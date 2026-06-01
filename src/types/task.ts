export type Priority = "alta" | "media" | "baja";

export type TaskStatus = "pendiente" | "completada";

export interface Task {
  id: string;
  title: string;
  description: string;
  subject: string;
  priority: Priority;
  status: TaskStatus;
  dueDate: string;
}