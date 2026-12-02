import { TaskDetailsPage } from "@/views/task-details-page";

export default async function TaskPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {

    const { id } = await params;

    return (
        <div className="w-full flex-1 h-full overflow-y-auto p-6">
            <TaskDetailsPage id={id} />
        </div>
    )
}