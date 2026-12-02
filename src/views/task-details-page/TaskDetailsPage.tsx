"use client"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useProjectStore } from "@/entites/projects";
import { useTasksStore } from "@/entites/tasks";
import { DescriptionCard, HeaderInput } from "@/shared/ui";
import { TaskStats } from "@/widgets/task-details";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { FC } from "react";
import { useShallow } from "zustand/shallow";

export const TaskDetailsPage: FC<{
    id: string;
}> = ({ id }) => {

    const router = useRouter()
    const { updateTask, deleteTask } = useTasksStore()
    const task = useTasksStore(
        useShallow((s) => s.tasks.find((t) => t.id === id))
    )

    const project = useProjectStore(
        useShallow((s) => s.projects.find((p) => p.id === task?.projectLinks?.id))
    )

    if (!task) return null;

    const handleChangeTitle = (title: string) => {
        if (title.trim() === task.title) return;
        if (!title.trim()) return;
        updateTask({
            ...task,
            title: title.trim(),
            updatedAt: Date.now(),
        })
    }

    const handleChangeDescription = (description: string) => {
        if (description.trim() === task.description) return;
        if (!description.trim()) return;
        updateTask({
            ...task,
            description: description.trim(),
            updatedAt: Date.now(),
        })
    }

    return (
        <>
            <Breadcrumb className="mb-8">
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink onClick={() => router.back()}>
                            <div className="flex items-center gap-2 cursor-pointer">
                                <ArrowLeftIcon size={16} />
                                Back
                            </div>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbPage>{task.title}</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
            <div className="flex items-start gap-4">
                <div className="w-full flex flex-col gap-4">
                    <HeaderInput
                        value={task.title}
                        onChange={handleChangeTitle}
                    />
                    <DescriptionCard
                        value={task.description}
                        onChange={handleChangeDescription}
                        rows={12}
                    />
                </div>
                <div className="w-[30%] flex flex-col gap-4">
                    <TaskStats task={task} />
                    {project && (
                        <Card className="p-4 gap-0 shadow-sm">
                            <h3 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Project</h3>
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-md" style={{ backgroundColor: project.color }} />
                                <span className="text-sm font-medium">{project.name}</span>
                            </div>
                        </Card>
                    )}
                    <div className="flex flex-col gap-1">
                        <Button
                            onClick={() => {
                                updateTask({
                                    ...task,
                                    status: "done",
                                    updatedAt: Date.now(),
                                });
                            }}
                            className="cursor-pointer"
                            size="lg"
                        >
                            Mark as done
                        </Button>
                        <Button
                            onClick={() => {
                                deleteTask(task.id);
                                router.back();
                            }}
                            className="cursor-pointer"
                            variant="destructive"
                            size="lg"
                        >
                            Delete Task
                        </Button>
                    </div>
                </div>
            </div>
        </>
    )
}