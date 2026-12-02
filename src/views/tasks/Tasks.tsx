"use client"
import { Button } from "@/components/ui/button"
import { TaskStatus, useTasksStore } from "@/entites/tasks"
import { TASK_FILTERS } from "@/features/task"
import { SortTableTabs } from "@/shared/ui"
import { CreateTaskDialog, HeaderPage, TaskTable } from "@/widgets/tasks"
import { Plus } from "lucide-react"
import { useState } from "react"
import { useShallow } from "zustand/shallow"

type TaskTabs = "all" | TaskStatus;

export const Tasks = () => {
    const [openDialog, setOpenDialog] = useState(false)
    const tasks = useTasksStore(useShallow(state => state.tasks))
    const [status, setStatus] = useState<TaskTabs>("all")

    const counts = tasks.reduce<Record<string, number>>((acc, t) => {
        acc[t.status] = (acc[t.status] ?? 0) + 1
        return acc
    }, { all: tasks.length })

    const visible = status === "all"
        ? tasks
        : tasks.filter((t) => t.status === status)

    return (
        <>
            <HeaderPage
                title="Tasks"
                action={
                    <Button onClick={() => setOpenDialog(true)}>
                        <Plus size={12} />
                        Add Tasks
                    </Button>
                }
            />
            <SortTableTabs<TaskTabs>
                className="mb-4"
                value={status}
                onChange={setStatus}
                tabs={TASK_FILTERS.map((f) => ({
                    value: f.value,
                    label: f.label,
                    count: f.value === "all" ? tasks.length : counts[f.value] ?? 0,
                }))}
            />
            <TaskTable tasks={visible} maxRows={10} />
            <CreateTaskDialog
                open={openDialog}
                onClose={() => setOpenDialog(false)}
            />
        </>
    )
}