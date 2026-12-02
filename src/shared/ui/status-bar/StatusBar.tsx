import { Badge } from "@/components/ui/badge";
import { ProjectStatus } from "@/entites/projects";
import { TaskPriority, TaskStatus } from "@/entites/tasks";
import { cn } from "@/lib/utils";
import { FC } from "react";

type AllowedStatus = ProjectStatus | TaskPriority | TaskStatus;

type StatusBarProps = React.ComponentProps<typeof Badge> & {
    status: AllowedStatus;
}

const priorityConfig: Record<AllowedStatus, { color: string; label: string; bg: string }> = {
    critical: { color: "#EF4444", bg: "rgba(239, 68, 68, 0.2)", label: "Critical" },
    high: { color: "#F97316", bg: "rgba(249, 115, 22, 0.2)", label: "High" },
    medium: { color: "#FACC15", bg: "rgba(250, 204, 21, 0.2)", label: "Medium" },
    low: { color: "#9CA3AF", bg: "rgba(156, 163, 175, 0.2)", label: "Low" },

    planning: { color: "#8B5CF6", bg: "rgba(139, 92, 246, 0.2)", label: "Planning" },
    active: { color: "#22C55E", bg: "rgba(34, 197, 94, 0.2)", label: "Active" },
    paused: { color: "#F97316", bg: "rgba(249, 115, 22, 0.2)", label: "Paused" },
    completed: { color: "#6B7280", bg: "rgba(107, 114, 128, 0.2)", label: "Completed" },

    // tasks-status
    todo: { color: "#64748B", bg: "rgba(100, 116, 139, 0.2)", label: "Todo" },
    in_progress: { color: "#3B82F6", bg: "rgba(59, 130, 246, 0.2)", label: "In Progress" },
    done: { color: "#059669", bg: "rgba(5, 150, 105, 0.2)", label: "Done" },
    cancelled: { color: "#94A3B8", bg: "rgba(148, 163, 184, 0.2)", label: "Cancelled" },
}

export const StatusBar: FC<StatusBarProps> = (props) => {
    return (
        <Badge
            className={cn("text-xs font-semibold py-2 px-4", props.className)}
            style={{
                backgroundColor: priorityConfig[props.status].bg,
                color: priorityConfig[props.status].color,
            }}
            {...props}
        >
            {priorityConfig[props.status].label}
        </Badge>
    )
}