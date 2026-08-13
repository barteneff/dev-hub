import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, ExternalLink, Star } from "lucide-react";
import Link from "next/link";
import { FC } from "react";

type ReposProps = {
    id: number;
    name: string;
    description: string | null;
    stargazers_count: number;
    language: string | null;
    html_url: string;
}

export const RecentRepos: FC<{
    repos: ReposProps[]
}> = async ({
    repos
}) => {
        return (
            <Card>
                <CardHeader>
                    <CardTitle className="font-semibold">Recent Repositories</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {repos.map((r) => (
                            <div
                                key={r.id}
                                className="p-4 rounded-xl border border-border hover:border-border-foreground/50 hover:shadow-sm transition-all cursor-pointer group"
                            >
                                <div className="flex items-start justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <BookOpen size={14} className="text-foreground/50" />
                                        <span className="text-sm font-semibold text-foreground group-hover:text-blue-500 transition-colors">
                                            {r.name}
                                        </span>
                                    </div>
                                    <Link href={r.html_url} target="_blank">
                                        <ExternalLink
                                            size={12}
                                            className="text-foreground/50 group-hover:text-primary transition-colors"
                                        />
                                    </Link>
                                </div>
                                {r.description && (
                                    <p className="text-xs text-gray-400 mb-3">{r.description}</p>
                                )}
                                <div className="flex items-center gap-3 text-xs text-gray-400">
                                    <span className="flex items-center gap-1">
                                        <div
                                            className="w-2.5 h-2.5 rounded-full bg-blue-500"
                                        // style={{ backgroundColor: r }}
                                        />
                                        {r.language}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Star size={11} /> {r.stargazers_count}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        )
    }