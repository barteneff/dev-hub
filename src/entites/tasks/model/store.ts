import { create } from "zustand";
import { Task, TasksState } from "./types";
import { persist } from "zustand/middleware";

export const useTasksStore = create<TasksState>()(
    persist((set) => ({
        tasks: [],
        addTask: (task: Omit<Task, "id">) => set((state) => ({ 
            tasks: [...state.tasks, {
                ...task, 
                id: crypto.randomUUID()
            }]
        })),
    
        updateTask:(newTask: Task) => set((state) => ({ 
            tasks: state.tasks.map((task) => 
                task.id === newTask.id ? newTask : task
            )
        })),
    
        deleteTask: (id: string) => set((state) => ({ 
            tasks: state.tasks.filter((task) => task.id !== id)
        })),
    }),
    {
        name: "dev-hub-tasks",
        partialize: (state) => ({ tasks: state.tasks}),
    }
))