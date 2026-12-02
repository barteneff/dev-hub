import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FC } from "react"

export const ToolbarPage: FC = () => {
    return (
        <div className="flex items-center gap-3 mb-4 shrink-0">
            <Tabs>
                <TabsList>
                    <TabsTrigger value="overview">All tasks</TabsTrigger>
                    <TabsTrigger value="analytics">In progress</TabsTrigger>
                    <TabsTrigger value="reports">Active</TabsTrigger>
                    <TabsTrigger value="settings">Completed</TabsTrigger>
                </TabsList>
            </Tabs>
        </div>
    )
}