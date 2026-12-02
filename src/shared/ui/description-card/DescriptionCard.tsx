"use client"
import { Card } from "@/components/ui/card";
import { FC } from "react";

export const DescriptionCard: FC<{
    value?: string;
    rows?: number;
    onChange: (value: string) => void;
}> = ({ value, rows = 3, onChange }) => {

    return (
        <Card className="p-5 shadow-md">
            <h3 className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-3">Description</h3>
            <textarea value={value} onChange={(e) => onChange(e.target.value)}
                placeholder="Describe what this task is about…"
                rows={rows}
                className="w-full text-sm text-foreground leading-relaxed placeholder-gray-300 outline-none resize-none bg-transparent"
            />
        </Card>
    )
}