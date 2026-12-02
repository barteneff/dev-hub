import { FC } from "react";

export const HeaderPage: FC<{
    title: string;
    action?: React.ReactNode;
}> = ({ title, action }) => {
    return (
        <div className="flex items-center justify-between mb-6">
            <div>
                <h1 className="text-xl font-bold text-foreground">{title}</h1>
            </div>
            {action}
        </div>
    )
}