import { ProjectStatus } from "@/entites/projects";

type StatusItem = {
    label: string;
    value: ProjectStatus;
}

export const ACCENT_COLORS = [
    { label: "Blue", value: "#3B82F6" }, { label: "Purple", value: "#8B5CF6" },
    { label: "Green", value: "#22C55E" }, { label: "Orange", value: "#F97316" },
    { label: "Pink", value: "#EC4899" }, { label: "Yellow", value: "#FACC15" },
    { label: "Gray", value: "#6B7280" }, { label: "Red", value: "#EF4444" },
]

export const PROJECT_STATUS_ITEMS: StatusItem[] = [
    { label: "Planning", value: "planning" },
    { label: "Active", value: "active" },
    { label: "Paused", value: "paused" },
    { label: "Completed", value: "completed" },
]

export const PROJECT_FILTERS: { value: "all" |ProjectStatus; label: string }[] = [
    { value: "all", label: "All" },
    { value: "planning", label: "Planning" },
    { value: "active", label: "Active" },
    { value: "paused", label: "Paused" },
    { value: "completed", label: "Completed" },
] as const