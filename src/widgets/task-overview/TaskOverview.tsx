"use client";
import { Card } from "@/components/ui/card";
import { useTasksStore } from "@/entites/tasks";
import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { FC } from "react";
import { useShallow } from "zustand/shallow";

export const TaskOverview: FC = () => {
    const router = useRouter();
    const tasks = useTasksStore(
        useShallow((state) => state.tasks)
    );

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((task) => task.status === "done").length;
    const inProgressTasks = tasks.filter((task) => task.status === "in_progress").length;
    const overdueTasks = tasks.filter((task) => task.status === "cancelled").length;


    return (
        <Card className="w-full p-5 h-full">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-foreground">Task Overview</h3>
                <button
                    onClick={() => router.push("/tasks")}
                    className="cursor-pointer text-xs text-foreground/50 hover:text-foreground transition-colors flex items-center gap-0.5"
                >
                    View all <ChevronRight size={12} />
                </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
                {[
                    {
                        label: "Total",
                        value: totalTasks,
                        color: "#6B7280",
                        bg: "rgba(107, 114, 128, 0.2)",
                    },
                    {
                        label: "Completed",
                        value: completedTasks,
                        color: "#22C55E",
                        bg: "rgba(34, 197, 94, 0.2)",
                    },
                    {
                        label: "In Progress",
                        value: inProgressTasks,
                        color: "#3B82F6",
                        bg: "rgba(59, 130, 246, 0.2)",
                    },
                    {
                        label: "Overdue",
                        value: overdueTasks,
                        color: "#EF4444",
                        bg: "rgba(239, 68, 68, 0.2)",
                    },
                ].map((s) => (
                    <div
                        key={s.label}
                        className="p-3 rounded-xl"
                        style={{ backgroundColor: s.bg }}
                    >
                        <div
                            className="text-2xl font-bold"
                            style={{ color: s.color }}
                        >
                            {s.value}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">
                            {s.label}
                        </div>
                    </div>
                ))}
            </div>
            {/* <div className="mt-4">
                <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                    <span>Progress</span>
                    <span>44%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-green-400 rounded-full"
                        style={{ width: "44%", transition: "width 0.6s" }}
                    />
                </div>
            </div> */}
        </Card>
    )
}