"use client"
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Project } from "@/entites/projects";
import { StatusBar } from "@/shared/ui";
import { Bug, Clock } from "lucide-react";
import { CSSProperties, FC } from "react";
import { useRouter } from "next/navigation";
import { useTasksStore } from "@/entites/tasks";
import { format } from "date-fns";

const DEFAULT_ROW_HEIGHT = 48
const DEFAULT_HEADER_HEIGHT = 40

type Props = {
    projects?: Project[];
    rowHeight?: number;
    headerHeight?: number;
    maxRows?: number;
}

function TableHeaderComponent() {
    return (
        <TableHeader className="sticky top-0 z-10 bg-muted">
            <TableRow>
                <TableHead className="w-[30%] text-[12px] text-foreground/50 uppercase">Project</TableHead>
                <TableHead className="w-[15%] text-[12px] text-foreground/50 uppercase">Status</TableHead>
                <TableHead className="w-[20%] text-[12px] text-foreground/50 uppercase">Progress</TableHead>
                {/* <TableHead className="w-[15%] text-[12px] text-foreground/50 uppercase">Stack</TableHead> */}
                <TableHead className="w-[10%] text-[12px] text-foreground/50 uppercase">Deadline</TableHead>
                <TableHead className="w-[10%] text-[12px] text-foreground/50 uppercase text-right">Issues</TableHead>
            </TableRow>
        </TableHeader>
    )
}

export const ProjectTable: FC<Props> = ({
    projects = [],
    rowHeight = DEFAULT_ROW_HEIGHT,
    headerHeight = DEFAULT_HEADER_HEIGHT,
    maxRows,
}) => {

    const router = useRouter();
    const tasks = useTasksStore(state => state.tasks);

    const containerStyle = {
        "--row-height": `${rowHeight}px`,
        "--header-height": `${headerHeight}px`,
        ...(maxRows
            ? { maxHeight: headerHeight + maxRows * rowHeight }
            : {}),
    } as CSSProperties

    if (projects.length === 0) {
        return (
            <Table containerStyle={containerStyle}>
                <TableHeaderComponent />
                <TableBody>
                    <TableRow>
                        <TableCell colSpan={7} className="text-center text-foreground/50">
                            No projects found
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        );
    }

    return (
        <Table containerStyle={containerStyle}>
            <TableHeaderComponent />
            <TableBody>
                {projects.map(p => {
                    const projectTasks = tasks.filter(t => t.projectLinks?.id === p.id);
                    const percentProgress = projectTasks.filter(t => t.status === "done").length / projectTasks.length * 100;

                    return (
                        <TableRow key={p.id} onClick={() => router.push(`/projects/${p.id}`)} className="cursor-pointer">
                            <TableCell>
                                {p.name || "Untitled Project"}
                            </TableCell>
                            <TableCell>
                                <StatusBar
                                    status={p.status}
                                />
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <Progress
                                        value={percentProgress}
                                        styles={{
                                            root: "w-1/2",
                                            track: "",
                                            indicator: "bg-red-400",
                                        }}
                                    />
                                    <span className="text-xs font-medium">
                                        {percentProgress.toFixed(0)}%
                                    </span>
                                </div>
                            </TableCell>
                            {/* <TableCell>
                                    <Badge variant="secondary" className="text-xs">
                                        TypeScript
                                    </Badge>
                                </TableCell> */}
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <Clock size={14} />
                                    <span className="text-xs">
                                        {format(p.dueDate, "MMM d, yyyy")}
                                    </span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2 justify-end">
                                    <Bug size={14} />
                                    <span>
                                        {projectTasks.length}
                                    </span>
                                </div>
                            </TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>
        </Table>
    )
}