"use client"
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Project, ProjectStatus, useProjectStore } from "@/entites/projects";
import { PROJECT_STATUS_ITEMS } from "@/features/project";
import { Clock } from "lucide-react";
import { FC } from "react";

export const ProjectDetails: FC<{
    project: Project;
}> = ({ project }) => {

    const { updateProject } = useProjectStore();

    const handleStatusChange = (status: ProjectStatus) => {
        if (status === project.status) return;
        updateProject({
            ...project,
            status,
            updatedAt: Date.now(),
        })
    }

    return (
        <Card className="p-4">
            <h3 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Properties</h3>
            <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                    <span className="text-xs text-gray-500">Status</span>
                    <Select items={PROJECT_STATUS_ITEMS} value={project.status}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Status:" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup className="space-y-2">
                                {PROJECT_STATUS_ITEMS.map((item) => (
                                    // <SelectItem
                                    //     key={item.value}
                                    //     value={item.value}
                                    //     onClick={() => handleStatusChange(item.value)}
                                    //     className="p-0"
                                    // >
                                    //     <StatusBar
                                    //         status={item.value}
                                    //         className="w-full h-8 rounded-md"
                                    //     />
                                    // </SelectItem>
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
                <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Deadline</span>
                    <span className="text-xs font-medium text-gray-700 flex items-center gap-1">
                        <Clock size={11} className="text-gray-400" />{new Date(project.dueDate).toLocaleDateString()}
                    </span>
                </div>
                {project.updatedAt && (
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">Updated</span>
                        <span className="text-xs text-gray-500">{new Date(project.updatedAt).toLocaleDateString()}</span>
                    </div>
                )}
            </div>
        </Card>
    )
}