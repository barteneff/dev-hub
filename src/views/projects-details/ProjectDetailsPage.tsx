"use client"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { useProjectStore } from "@/entites/projects";
import { useTasksStore } from "@/entites/tasks";
import { DescriptionCard, HeaderInput } from "@/shared/ui";
import { ColorChange, ProjectDetails } from "@/widgets/projects-details";
import { TaskTable } from "@/widgets/tasks";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { FC } from "react";
import { useShallow } from "zustand/shallow";

export const ProjectDetailsView: FC<{
    id: string;
}> = ({ id }) => {

    const router = useRouter()
    const { updateProject, deleteProject } = useProjectStore();
    const project = useProjectStore(
        useShallow((s) => s.projects.find((p) => p.id === id))
    )

    const tasks = useTasksStore(
        useShallow((s) => s.tasks.filter((t) => t.projectLinks?.id === project?.id))
    )

    if (!project) {
        return (
            <div className="flex flex-col items-center justify-center h-full">
                <h1 className="text-2xl font-bold">Project not found</h1>
                <p className="text-sm text-gray-500">The project you are looking for does not exist.</p>
                <Button
                    variant="outline"
                    onClick={() => router.push("/projects")}
                >
                    Go back to projects
                </Button>
            </div>
        )
    };

    const handleColorChange = (color: string) => {
        if (color === project.color) return;
        updateProject({
            ...project,
            color,
            updatedAt: Date.now(),
        })
    }

    const handleChangeName = (name: string) => {
        if (name.trim() === project.name) return;
        if (!name.trim()) return;
        updateProject({
            ...project,
            name: name.trim(),
            updatedAt: Date.now(),
        })
    }

    const handleChangeDescription = (description: string) => {
        if (description.trim() === project.description) return;
        if (!description.trim()) return;
        updateProject({
            ...project,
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
                        <BreadcrumbPage>{project.name || "Untitled Project"}</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
            <div className="flex items-start gap-4">
                <div className="w-full flex flex-col gap-4">
                    <HeaderInput value={project.name} onChange={handleChangeName} />
                    <DescriptionCard
                        value={project.description}
                        onChange={handleChangeDescription}
                        rows={4}
                    />
                    <TaskTable tasks={tasks} maxRows={6} />
                </div>
                <div className="w-[30%] flex flex-col gap-4">
                    <ProjectDetails project={project} />
                    <ColorChange color={project.color} onChange={handleColorChange} />
                    <Button
                        variant="destructive"
                        onClick={() => {
                            deleteProject(project.id);
                            router.push("/projects");
                        }}
                        className="cursor-pointer"
                    >
                        Delete Project
                    </Button>
                </div>
            </div>
        </>
    )
}