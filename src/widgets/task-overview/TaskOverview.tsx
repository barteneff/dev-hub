import { Card } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";
import { FC } from "react";

export const TaskOverview: FC = () => {
    return (
        <Card className="w-full p-5 h-full">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-foreground">Task Overview</h3>
                <button className="text-xs text-foreground/50 hover:text-foreground transition-colors flex items-center gap-0.5">
                    View all <ChevronRight size={12} />
                </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
                {[
                    {
                        label: "Total",
                        value: 32,
                        color: "#6B7280",
                        bg: "#F9FAFB",
                    },
                    {
                        label: "Completed",
                        value: 14,
                        color: "#22C55E",
                        bg: "#F0FDF4",
                    },
                    {
                        label: "In Progress",
                        value: 11,
                        color: "#3B82F6",
                        bg: "#EFF6FF",
                    },
                    {
                        label: "Overdue",
                        value: 3,
                        color: "#EF4444",
                        bg: "#FEF2F2",
                    },
                ].map((s) => (
                    <div
                        key={s.label}
                        className="p-3 rounded-xl"
                        style={{ backgroundColor: s.bg }}
                    >
                        <div
                            className="text-2xl font-bold"
                            style={{ color: s.color }}
                        >
                            {s.value}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">
                            {s.label}
                        </div>
                    </div>
                ))}
            </div>
            {/* <div className="mt-4">
                <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                    <span>Progress</span>
                    <span>44%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-green-400 rounded-full"
                        style={{ width: "44%", transition: "width 0.6s" }}
                    />
                </div>
            </div> */}
        </Card>
    )
}