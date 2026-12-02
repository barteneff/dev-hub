"use client"
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dot, StatusBar } from "@/shared/ui";
import { Clock, Trash2 } from "lucide-react";
import { CSSProperties, FC } from "react";
import { Task, useTasksStore } from "@/entites/tasks";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { useProjectStore } from "@/entites/projects";

const DEFAULT_ROW_HEIGHT = 48
const DEFAULT_HEADER_HEIGHT = 40

type Props = {
    tasks: Task[];
    rowHeight?: number;
    headerHeight?: number;
    maxRows?: number;
}

function TableHeaderComponent() {
    return (
        <TableHeader className="sticky top-0 z-10 bg-muted">
            <TableRow>
                <TableHead className="w-[3%]" />
                <TableHead className="w-[35%] text-[12px] text-foreground/50 uppercase">Title</TableHead>
                <TableHead className="w-[15%] text-[12px] text-foreground/50 uppercase">Status</TableHead>
                <TableHead className="w-[12%] text-[12px] text-foreground/50 uppercase">Priority</TableHead>
                <TableHead className="w-[20%] text-[12px] text-foreground/50 uppercase">Project</TableHead>
                <TableHead className="w-[10%] text-[12px] text-foreground/50 uppercase">Due</TableHead>
                <TableHead className="w-[5%]" />
            </TableRow>
        </TableHeader>
    )
}

export const TaskTable: FC<Props> = ({
    tasks,
    rowHeight = DEFAULT_ROW_HEIGHT,
    headerHeight = DEFAULT_HEADER_HEIGHT,
    maxRows,
}) => {

    const router = useRouter();
    const { projects } = useProjectStore()
    const { deleteTask } = useTasksStore()

    const containerStyle = {
        "--row-height": `${rowHeight}px`,
        "--header-height": `${headerHeight}px`,
        ...(maxRows
            ? { maxHeight: headerHeight + maxRows * rowHeight }
            : {}),
    } as CSSProperties

    if (tasks.length === 0) {
        return (
            <Table
                containerStyle={containerStyle}
            >
                <TableHeaderComponent />
                <TableBody>
                    <TableRow>
                        <TableCell colSpan={7} className="text-center text-foreground/50">
                            No tasks found
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        );
    }

    return (
        <Table containerStyle={containerStyle}>
            <TableHeaderComponent />
            <TableBody className="[&_td]:py-0 [&_td]:overflow-hidden">
                {tasks.map(task => {
                    const project = projects.find(project => project.id === task.projectLinks?.id) ?? {
                        id: "",
                        name: "No Project",
                        color: "#64748B",
                    }

                    return (
                        <TableRow
                            key={task.id}
                            onClick={() => router.push(`/tasks/${task.id}`)}
                            className="cursor-pointer"
                        >
                            <TableCell>
                                <Checkbox />
                            </TableCell>
                            <TableCell className="font-medium">{task.title}</TableCell>
                            <TableCell>
                                <StatusBar
                                    status={task.status}
                                />
                            </TableCell>
                            <TableCell>
                                <StatusBar
                                    status={task.priority}
                                />
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <Dot color={project.color} />
                                    <span className="font-medium">
                                        {project.name}
                                    </span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="h-full flex items-center gap-2">
                                    <Clock size={14} />
                                    <span>{format(task.dueDate ?? new Date(), "MMM d")}</span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <Button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        deleteTask(task.id)
                                    }}
                                    variant="default"
                                    className="text-gray-500 cursor-pointer bg-transparent hover:bg-transparent hover:text-destructive"
                                >
                                    <Trash2 />
                                </Button>
                            </TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>
        </Table>
    )
}