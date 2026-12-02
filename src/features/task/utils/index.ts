import { TaskPriority, TaskStatus } from "@/entites/tasks";

type TaskStatusItem = {
    label: string;
    value: TaskStatus;
}

type TaskPriorityItem = {
    label: string;
    value: TaskPriority;
}

export const TASK_STATUS_ITEMS: TaskStatusItem[] = [
    { label: "Todo", value: "todo" },
    { label: "In Progress", value: "in_progress" },
    { label: "Done", value: "done" },
    { label: "Cancelled", value: "cancelled" },
]

export const TASK_PRIORITY_ITEMS: TaskPriorityItem[] = [
    { label: "Low", value: "low" },
    { label: "Medium", value: "medium" },
    { label: "High", value: "high" },
    { label: "Critical", value: "critical" },
]

export const TASK_FILTERS: { value: "all" | TaskStatus; label: string }[] = [
    { value: "all", label: "All Tasks" },
    { value: "todo", label: "Todo" },
    { value: "in_progress", label: "In Progress" },
    { value: "done", label: "Done" },
    { value: "cancelled", label: "Cancelled" },
] as const