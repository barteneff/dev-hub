import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAuthenticatedUser } from "@/lib/github";
import { FC } from "react";
import { ProfileInfo } from "./ui/profile-info";
import { FolderKanban, Star, Users } from "lucide-react";

export const GithubProfile: FC = async () => {

    const data = await getAuthenticatedUser()

    if (!data) {
        return null
    }

    return (
        <Card className="w-full h-full">
            <CardHeader>
                <CardTitle className="font-semibold">GitHub Profile</CardTitle>
            </CardHeader>
            <CardContent>
                <ProfileInfo
                    login={data.login}
                    avatarUrl={data.avatar_url}
                    bio={data.bio}
                />
                <div className="grid grid-cols-2 gap-2 mb-4">
                    {[
                        { label: "Followers", value: data.followers, icon: Users },
                        { label: "Following", value: data.following, icon: Users },
                        { label: "Repositories", value: data.public_repos + (data?.total_private_repos ?? 0), icon: FolderKanban },
                        { label: "Stars", value: 0, icon: Star },
                    ].map((s) => (
                        <div
                            key={s.label}
                            className="flex items-center gap-2 p-2.5 rounded-xl"
                        >
                            <s.icon size={13} className="text-foreground/50" />
                            <div>
                                <div className="text-xs font-bold text-foreground">
                                    {s.value}
                                </div>
                                <div className="text-[10px] text-foreground/50">{s.label}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}