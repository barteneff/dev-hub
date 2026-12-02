"use client"
import { Dialog, DialogContent, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { Controller, useForm } from "react-hook-form"
import * as z from "zod"
import { FC } from "react";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group";
import { CalendarIcon, Plus } from "lucide-react";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Kbd } from "@/components/ui/kbd";
import { TaskPriority, TaskStatus, useTasksStore } from "@/entites/tasks";
import { TASK_PRIORITY_ITEMS, TASK_STATUS_ITEMS } from "@/features/task";
import { useProjectStore } from "@/entites/projects";

type Props = {
    open: boolean;
    onClose: () => void;
}

const formSchema = z.object({
    title: z
        .string()
        .min(5, "Task title must be at least 5 characters.")
        .max(32, "Task title must be at most 32 characters."),
    description: z.string(),
    priority: z.string(),
    status: z.string(),
    projectId: z.string().nullable(),
    dueDate: z.date(),
})

export const CreateTaskDialog: FC<Props> = ({
    open,
    onClose,
}) => {
    const { projects } = useProjectStore()
    const { addTask } = useTasksStore()

    const form = useForm<z.infer<typeof formSchema>>({
        defaultValues: {
            title: "",
            description: "",
            priority: "low" as TaskPriority,
            status: "todo" as TaskStatus,
            projectId: null,
            dueDate: new Date(),
        }
    })

    function onSubmit(data: z.infer<typeof formSchema>) {
        const project = projects.find((p) => p.id === data.projectId)

        addTask({
            title: data.title,
            description: data.description,
            priority: data.priority as TaskPriority,
            status: data.status as TaskStatus,
            projectLinks: project
                ? {
                    id: project.id,
                    color: project.color,
                } : null,
            labels: [],
            dueDate: data.dueDate.getTime(),
            createdAt: Date.now(),
            updatedAt: null,
        })
        form.reset()
        onClose()
    }

    return (
        <Dialog
            open={open}
            onOpenChange={(nextOpen) => {
                if (!nextOpen) onClose()
            }}
        >
            <DialogContent>
                <div>
                    <div className="flex items-center gap-2">
                        <div className="bg-foreground rounded-md p-2">
                            <Plus size={16} className="text-background" />
                        </div>
                        <DialogTitle>New task</DialogTitle>
                    </div>
                </div>
                <form id="create-task-form" onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <Controller
                            name="title"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel
                                        htmlFor="create-task-form-title"
                                        className="text-xs"
                                    >
                                        Title
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="create-task-form-title"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Task title..."
                                        autoComplete="off"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="description"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="create-task-form-description" className="text-xs">
                                        Description
                                    </FieldLabel>
                                    <InputGroup>
                                        <InputGroupTextarea
                                            {...field}
                                            id="create-task-form-description"
                                            placeholder="Add details, steps, or context..."
                                            rows={6}
                                            className="min-h-24 resize-none"
                                            aria-invalid={fieldState.invalid}
                                        />
                                        <InputGroupAddon align="block-end">
                                            <InputGroupText className="tabular-nums text-xs">
                                                {field.value.length}/100 characters
                                            </InputGroupText>
                                        </InputGroupAddon>
                                    </InputGroup>
                                </Field>
                            )}
                        />
                        <div className="flex items-center gap-2">
                            <Controller
                                name="priority"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="create-task-form-priority" className="text-xs">
                                            Priority
                                        </FieldLabel>
                                        <Select
                                            items={TASK_PRIORITY_ITEMS}
                                            value={field.value}
                                            onValueChange={field.onChange}
                                        >
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Status:" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    {TASK_PRIORITY_ITEMS.map((item) => (
                                                        <SelectItem key={item.value} value={item.value}>
                                                            {item.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                    </Field>
                                )}
                            />
                            <Controller
                                name="status"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="create-task-form-status" className="text-xs">
                                            Status
                                        </FieldLabel>
                                        <Select
                                            items={TASK_STATUS_ITEMS}
                                            value={field.value}
                                            onValueChange={field.onChange}
                                        >
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Status:" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    {TASK_STATUS_ITEMS.map((item) => (
                                                        <SelectItem key={item.value} value={item.value}>
                                                            {item.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                    </Field>
                                )}
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <Controller
                                name="projectId"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="create-task-form-project" className="text-xs">
                                            Project
                                        </FieldLabel>
                                        <Select
                                            items={projects.map((p) => ({
                                                label: p.name || "Unnamed project",
                                                value: p.id,
                                            }))}
                                            value={field.value || null}
                                            onValueChange={field.onChange}
                                        >
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Select project:" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    {projects.map((p) => (
                                                        <SelectItem key={p.id} value={p.id}>
                                                            {p.name || "Unnamed project"}
                                                        </SelectItem>
                                                    ))}
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                    </Field>

                                )}
                            />
                            <Controller
                                name="dueDate"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="create-task-form-dueDate" className="text-xs">
                                            Deadline
                                        </FieldLabel>
                                        <Popover>
                                            <PopoverTrigger
                                                render={
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        data-empty={!field.value}
                                                        className="justify-start text-left font-normal data-[empty=true]:text-muted-foreground"
                                                    />
                                                }
                                            >
                                                <CalendarIcon />
                                                {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0">
                                                <Calendar mode="single" selected={field.value} onSelect={field.onChange} />
                                            </PopoverContent>
                                        </Popover>
                                    </Field>
                                )}
                            />
                        </div>
                    </FieldGroup>
                </form>
                <DialogFooter>
                    <div className="w-full flex items-center gap-2 justify-between">
                        <span>
                            Press <Kbd>Enter</Kbd> to create a task
                        </span>
                        <div className="flex items-center gap-2">
                            <Button
                                onClick={() => {
                                    form.reset()
                                    onClose()
                                }}
                                variant="ghost"
                                type="button"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="button"
                                onClick={form.handleSubmit(onSubmit)}
                            >
                                Create Task
                            </Button>
                        </div>
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}