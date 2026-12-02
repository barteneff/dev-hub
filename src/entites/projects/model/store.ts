import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Project, ProjectState } from "./types";

export const useProjectStore = create<ProjectState>()(
    persist((set) => ({
        projects: [],
        addProject: (project: Omit<Project, "id">) => set((state) => ({
            projects: [...state.projects, {...project, id: crypto.randomUUID()}]
        })),
    
        updateProject:(newProject: Project) => set((state) => ({ 
            projects: state.projects.map((project) => 
                project.id === newProject.id ? newProject : project
            )
        })),
    
        deleteProject: (id: string) => set((state) => ({ 
            projects: state.projects.filter((project) => project.id !== id)
        })),
    }), {
        name: "dev-hub-projects",
        partialize: (state) => ({ projects: state.projects}),
    }
))