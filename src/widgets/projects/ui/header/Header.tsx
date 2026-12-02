import { FC, ReactNode } from "react";

type HeaderProps = {
    action?: ReactNode;
}

export const Header: FC<HeaderProps> = ({
    action,
}) => {

    return (
        <div className="flex items-center justify-between mb-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-xl font-bold text-foreground">Projects</h1>
            </div>
            <div className="flex items-center gap-2">
                {action}
            </div>
        </div>
    )
}