"use client";
import { Button } from "@/components/ui/button";
import { CreateProjectDialog, Header, ProjectTable } from "@/widgets/projects";
import { Layers, LayoutList, Plus } from "lucide-react";
import { FC, useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectStatus, useProjectStore } from "@/entites/projects";
import { SortTableTabs } from "@/shared/ui";
import { PROJECT_FILTERS } from "@/features/project";
import { useShallow } from "zustand/shallow";

type ProjectTabs = "all" | ProjectStatus;

export const Projects: FC = () => {
    const [openDialog, setOpenDialog] = useState(false);
    const [status, setStatus] = useState<ProjectTabs>("all")
    const projects = useProjectStore(useShallow(state => state.projects))

    const counts = projects.reduce<Record<string, number>>((acc, p) => {
        acc[p.status] = (acc[p.status] ?? 0) + 1
        return acc
    }, { all: projects.length })

    const visible = status === "all"
        ? projects
        : projects.filter((p) => p.status === status)

    return (
        <>
            <Header
                action={
                    <>
                        <Tabs>
                            <TabsList>
                                <TabsTrigger value="all" className="text-xs">
                                    <Layers />
                                </TabsTrigger>
                                <TabsTrigger value="active" className="text-xs">
                                    <LayoutList />
                                </TabsTrigger>
                            </TabsList>
                        </Tabs>
                        <Button onClick={() => setOpenDialog(true)}>
                            <Plus size={12} />
                            Add Project
                        </Button>
                    </>
                }
            />
            <SortTableTabs<ProjectTabs>
                className="mb-6"
                value={status}
                onChange={setStatus}
                tabs={PROJECT_FILTERS.map((f) => ({
                    value: f.value,
                    label: f.label,
                    count: f.value === "all" ? projects.length : counts[f.value] ?? 0,
                }))}
            />
            <ProjectTable projects={visible} />
            <CreateProjectDialog open={openDialog} onClose={() => setOpenDialog(false)} />
        </>
    )
}