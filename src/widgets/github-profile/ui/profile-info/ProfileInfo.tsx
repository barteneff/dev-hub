import { FC } from "react";

interface ProfileInfoProps {
    login: string | null;
    avatarUrl: string;
    bio: string | null;
}

export const ProfileInfo: FC<ProfileInfoProps> = ({
    login,
    avatarUrl,
    bio,
}) => {
    return (
        <div className="flex items-center gap-3 mb-4">
            {avatarUrl ? (
                <img
                    src={avatarUrl}
                    alt={"user avatar"}
                    className="size-7 rounded-full"
                />
            ) : (
                <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-gray-700 to-gray-900 flex items-center justify-center text-white text-lg font-bold shrink-0">
                    {login?.charAt(0)}
                </div>
            )}
            <div className="flex flex-col">
                <div className="text-sm font-semibold text-foreground">
                    {login}
                </div>
                {bio && (
                    <div className="text-xs text-foreground/50">
                        Full-stack & systems engineer
                    </div>
                )}
            </div>
        </div>
    )
}