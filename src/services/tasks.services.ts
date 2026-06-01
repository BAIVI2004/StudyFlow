import AsyncStorage from "@react-native-async-storage/async-storage";
import { Task } from "../types/task";

const STORAGE_KEY = "studyflow_tasks";

const initialTasks: Task[] = [
  {
    id: "1",
    title: "Parcial de Redes",
    description: "Repasar capítulos 4 a 7. Hacer resumen de subnetting. Revisar ejercicios del TP anterior.",
    subject: "Redes",
    priority: "alta",
    status: "pendiente",
    dueDate: "20/06/2025",
  },
  {
    id: "2",
    title: "TP de Algoritmos",
    description: "Implementar algoritmo de ordenamiento y entregar con documentación.",
    subject: "Algoritmos",
    priority: "media",
    status: "pendiente",
    dueDate: "25/06/2025",
  },
  {
    id: "3",
    title: "Leer capítulo 3 de BD",
    description: "Leer y hacer resumen del capítulo 3 del libro de Base de Datos.",
    subject: "Base de Datos",
    priority: "baja",
    status: "completada",
    dueDate: "10/06/2025",
  },
  {
    id: "4",
    title: "Ejercicios de Matemática",
    description: "Resolver ejercicios de integrales de la práctica 5.",
    subject: "Matemática",
    priority: "media",
    status: "pendiente",
    dueDate: "22/06/2025",
  },
];

async function loadTasks(): Promise<Task[]> {
  const stored = await AsyncStorage.getItem(STORAGE_KEY);
  if (stored) return JSON.parse(stored);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(initialTasks));
  return initialTasks;
}

async function persistTasks(tasks: Task[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export async function getTasks(): Promise<Task[]> {
  return await loadTasks();
}

export async function getTaskById(id: string): Promise<Task | undefined> {
  const tasks = await loadTasks();
  return tasks.find((t) => t.id === id);
}

export async function saveTask(task: Task): Promise<void> {
  const tasks = await loadTasks();
  tasks.push(task);
  await persistTasks(tasks);
}

export async function updateTaskStatus(id: string, status: Task["status"]): Promise<void> {
  const tasks = await loadTasks();
  const index = tasks.findIndex((t) => t.id === id);
  if (index !== -1) {
    tasks[index].status = status;
    await persistTasks(tasks);
  }
}

export async function deleteTask(id: string): Promise<void> {
  const tasks = await loadTasks();
  const filtered = tasks.filter((t) => t.id !== id);
  await persistTasks(filtered);
}