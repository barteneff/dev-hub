import { Card } from "@/components/ui/card";
import { ACCENT_COLORS } from "@/features/project";
import { cn } from "@/lib/utils";
import { FC } from "react";

export const ColorChange: FC<{
    color: string;
    onChange: (color: string) => void;
}> = ({ color, onChange }) => {
    return (
        <Card className="p-4">
            <h3 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Color</h3>
            <div className="flex flex-wrap gap-2">
                {ACCENT_COLORS.map((c) => (
                    <button
                        type="button"
                        key={c.value}
                        title={c.label}
                        onClick={() => onChange(c.value)}
                        className={cn("w-7 h-7 rounded-lg transition-all",
                            color === c.value ? "ring-2 ring-offset-2 ring-gray-400 scale-110" : "hover:scale-105")
                        }
                        style={{ backgroundColor: c.value }}
                    />
                ))}
            </div>
        </Card>
    )
}