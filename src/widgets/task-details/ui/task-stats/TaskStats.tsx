"use client"
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Task, TaskPriority, TaskStatus, useTasksStore } from "@/entites/tasks";
import { TASK_PRIORITY_ITEMS, TASK_STATUS_ITEMS } from "@/features/task";
import { format } from "date-fns";
import { Clock } from "lucide-react";
import { FC } from "react";

export const TaskStats: FC<{
    task: Task
}> = ({ task }) => {

    const { updateTask } = useTasksStore();

    const handleStatusChange = (status: TaskStatus) => {
        if (status === task.status) return;
        updateTask({
            ...task,
            status,
            updatedAt: Date.now(),
        })
    }

    const handlePriorityChange = (priority: TaskPriority) => {
        if (priority === task.priority) return;
        updateTask({
            ...task,
            priority,
            updatedAt: Date.now(),
        })
    }
    console.log(task);

    return (
        <Card className="p-4 shadow-sm">
            <h3 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Properties</h3>
            <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                    <span className="text-xs text-gray-500">Status</span>
                    <Select items={TASK_STATUS_ITEMS} value={task.status}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Status:" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup className="space-y-2">
                                {TASK_STATUS_ITEMS.map((item) => (
                                    <SelectItem
                                        key={item.value}
                                        value={item.value}
                                        onClick={() => handleStatusChange(item.value)}
                                    >
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <span className="text-xs text-gray-500">Priority</span>
                    <Select items={TASK_PRIORITY_ITEMS} value={task.priority}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Priority:" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup className="space-y-2">
                                {TASK_PRIORITY_ITEMS.map((item) => (
                                    <SelectItem
                                        key={item.value}
                                        value={item.value}
                                        onClick={() => handlePriorityChange(item.value)}
                                    >
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Deadline</span>
                    <span className="text-xs font-medium text-gray-700 flex items-center gap-1">
                        <Clock size={11} className="text-gray-400" />{format(new Date(task.dueDate), "MMM d, yyyy")}
                    </span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Created at</span>
                    <span className="text-xs font-medium text-gray-700 flex items-center gap-1">
                        <Clock size={11} className="text-gray-400" />{format(new Date(task.createdAt), "MMM d, yyyy")}
                    </span>
                </div>
                {task.updatedAt && (
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">Updated at</span>
                        <span className="text-xs text-gray-500">{format(new Date(task.updatedAt), "MMM d, yyyy HH:mm")}</span>
                    </div>
                )}
            </div>
        </Card>
    )
}