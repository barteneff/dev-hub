import { FC } from "react";

export const WelcomeHeader: FC<{
    name: string;
}> = ({ name }) => {
    return (
        <div className="mb-6">
            <h1 className="text-xl font-bold text-foreground">
                Good morning, {name} 👋
            </h1>
            <p className="text-sm text-foreground/50 mt-0.5">
                {new Date().toLocaleDateString()} · You have 3 tasks due today and 2 PRs awaiting review.
            </p>
        </div>
    )
}