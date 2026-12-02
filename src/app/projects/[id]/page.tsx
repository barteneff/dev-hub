import { ProjectDetailsView } from "@/views/projects-details";

export default async function ProjectPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params

    return (
        <div className="w-full flex-1 h-full overflow-y-auto p-6">
            <ProjectDetailsView id={id} />
        </div>
    )
}