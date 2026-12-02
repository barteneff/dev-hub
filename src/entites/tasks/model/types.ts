export type TaskPriority = "low" | "medium" | "high" | "critical";

export type TaskStatus = "todo" | "in_progress" | "done" | "cancelled";

type TaskProjectLink = {
    id: string;
    color: string;
}

export interface Task {
    id: string;
    title: string;
    description?: string;
    priority: TaskPriority;
    status: TaskStatus;
    projectLinks: TaskProjectLink | null;
    dueDate: number | "permanent";
    createdAt: number;
    updatedAt: number | null;
    labels: string[];
}

export interface TasksState {
    tasks: Task[];
    addTask: (task: Omit<Task, "id">) => void;
    updateTask: (task: Task) => void;
    deleteTask: (id: string) => void;
}

