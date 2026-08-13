import { HeaderPage, ToolbarPage } from "@/widgets/tasks";

export default function TasksPage() {

    return (
        <div className="w-full flex-1 overflow-y-auto p-6">
            <HeaderPage title="Tasks" pctDone={0} totalTasks={0} doneTasks={0} />
            <ToolbarPage />
        </div>
    )
}