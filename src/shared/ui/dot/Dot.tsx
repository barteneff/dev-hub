import { cn } from "@/lib/utils";
import { FC } from "react";

export const Dot: FC<{
    color: string;
    className?: string;
}> = ({ color, className }) => {
    return (
        <div className={cn("w-2 h-2 rounded-full shrink-0", className)}
            style={{
                backgroundColor: color,
            }}
        />
    )
}