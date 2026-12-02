"use client"
import { Dialog, DialogContent, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { Controller, useForm } from "react-hook-form"
import * as z from "zod"
import { FC } from "react";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group";
import { CalendarIcon, FolderKanbanIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProjectStatus, useProjectStore } from "@/entites/projects";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Kbd } from "@/components/ui/kbd";
import { ACCENT_COLORS, PROJECT_STATUS_ITEMS } from "@/features/project";

type Props = {
    open: boolean;
    onClose: () => void;
}

const formSchema = z.object({
    name: z
        .string()
        .min(5, "Bug title must be at least 5 characters.")
        .max(32, "Bug title must be at most 32 characters."),
    description: z
        .string()
        .min(20, "Description must be at least 20 characters.")
        .max(100, "Description must be at most 100 characters."),
    color: z.string().refine((color) => ACCENT_COLORS.some((c) => c.value === color), "Invalid color"),
    status: z.string(),
    dueDate: z.date(),
})

export const CreateProjectDialog: FC<Props> = ({
    open,
    onClose,
}) => {
    const { addProject } = useProjectStore()

    const form = useForm<z.infer<typeof formSchema>>({
        defaultValues: {
            name: "",
            description: "",
            color: "#3B82F6",
            status: "planning" as ProjectStatus,
            dueDate: new Date(),
        }
    })

    function onSubmit(data: z.infer<typeof formSchema>) {
        addProject({
            name: data.name,
            description: data.description.trim(),
            color: data.color,
            status: data.status as ProjectStatus,
            dueDate: data.dueDate.getTime(),
            createdAt: Date.now(),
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
                        <div className="bg-blue-500 rounded-md p-2">
                            <FolderKanbanIcon size={16} color="white" />
                        </div>
                        <DialogTitle>New project</DialogTitle>
                    </div>
                </div>
                <form id="create-project-form" onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <Controller
                            name="name"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel
                                        htmlFor="create-project-form-name"
                                        className="text-xs"
                                    >
                                        Project Name
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="create-project-form-name"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="e.g. My Project"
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
                                    <FieldLabel htmlFor="create-project-form-description" className="text-xs">
                                        Description
                                    </FieldLabel>
                                    <InputGroup>
                                        <InputGroupTextarea
                                            {...field}
                                            id="create-project-form-description"
                                            placeholder="What does this project do?"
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
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="color"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="create-project-form-color" className="text-xs">
                                        Color
                                    </FieldLabel>
                                    <div className="flex gap-2 flex-wrap">
                                        {ACCENT_COLORS.map((c) => (
                                            <button
                                                type="button"
                                                key={c.value}
                                                title={c.label}
                                                onClick={() => field.onChange(c.value)}
                                                className={cn("w-7 h-7 rounded-lg transition-all",
                                                    field.value === c.value ? "ring-2 ring-offset-2 ring-gray-400 scale-110" : "hover:scale-105")
                                                }
                                                style={{ backgroundColor: c.value }}
                                            />
                                        ))}
                                    </div>
                                </Field>
                            )}
                        />
                        <div className="flex items-center gap-2">
                            <Controller
                                name="status"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="create-project-form-status" className="text-xs">
                                            Status
                                        </FieldLabel>
                                        <Select items={PROJECT_STATUS_ITEMS} defaultValue={field.value}>
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Status:" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    {PROJECT_STATUS_ITEMS.map((item) => (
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
                                name="dueDate"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="create-project-form-dueDate" className="text-xs">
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
                            Press <Kbd>Enter</Kbd> to create a project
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
                                Create Project
                            </Button>
                        </div>
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}