import { Plus } from "lucide-react";
import { FC } from "react";

export const HeaderPage: FC<{
    title: string;
    pctDone: number;
    totalTasks: number;
    doneTasks: number;
    onNewTask?: () => void;
}> = ({ title, pctDone, totalTasks, doneTasks, onNewTask }) => {
    return (
        <div className="flex items-center justify-between mb-6">
            <div>
                <h1 className="text-xl font-bold text-gray-900">{title}</h1>
                <p className="text-sm text-gray-400 mt-0.5">{doneTasks} of {totalTasks} completed · {pctDone}% done</p>
            </div>
            <button onClick={onNewTask}
                className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors">
                <Plus size={15} /> New task
            </button>
        </div>
    )
}