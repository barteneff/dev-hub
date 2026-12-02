export type ProjectStatus = "active" | "paused" | "completed" | "planning";

export interface Project {
    id: string;
    name: string;
    description?: string;
    color: string;
    status: ProjectStatus;
    createdAt: number;
    updatedAt?: number;
    dueDate: number;
}

export interface ProjectState {
    projects: Project[];
    addProject: (project: Omit<Project, "id">) => void;
    updateProject: (project: Project) => void;
    deleteProject: (id: string) => void;
}