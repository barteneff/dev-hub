import { Card } from "@/components/ui/card";
import { ContributionCalendarWeek, getContributions } from "@/lib/github";
import { FC } from "react";

function HeatCell({ color }: { color: string }) {
    return (
        <div className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: color }} />
    )
}

const getMonthName = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", { month: "short" })
}

const getFormattedDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", { day: "numeric", month: "short" })
}

const getMonthList = (weeks: ContributionCalendarWeek[]) => {
    let monthList: string[] = [];

    weeks.forEach((week) => {
        const contributionDaysList = week.contributionDays;
        const monthName = getMonthName(contributionDaysList[0].date)

        if (monthList.length > 0) {
            if (monthList.at(-1) !== monthName) {
                monthList.push(monthName)
            }
        } else {
            monthList.push(monthName)
        }
    })

    return monthList;
}

export const GitHeatmap: FC = async () => {

    const { data: contributions, error: contributionsError } = await getContributions()

    if (!contributions) {
        console.error(contributionsError)
        return null;
    }

    const monthList = getMonthList(contributions.weeks)

    return (
        <Card className="w-fit h-fit p-5 gap-0 overflow-visible">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-foreground">Activity Heatmap</h3>
            </div>
            <div className="w-fit flex flex-col gap-1">
                <div className="flex items-center justify-between gap-1">
                    {monthList.map((monthName, i) => (
                        <span key={i} className="text-[10px] text-gray-400">
                            {monthName}
                        </span>
                    ))}
                </div>
                <div className="flex gap-1 min-w-max">
                    {contributions.weeks.map((week, wi) => (
                        <div key={wi} className="flex flex-col gap-1">
                            {week.contributionDays.map((day, di) => (
                                <div key={di} className="group relative">
                                    <HeatCell color={day.color} />
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 bg-gray-900 text-white text-[10px] rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-10 transition-opacity">
                                        {Number(day.contributionCount) === 0
                                            ? "No activity"
                                            : `${getFormattedDate(day.date)} - ${Number(day.contributionCount)} contributions`}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex items-center gap-1.5 mt-3">
                <span className="text-[10px] text-gray-400">Less</span>
                {contributions.colors.map((color, i) => (
                    <HeatCell key={i} color={color} />
                ))}
                <span className="text-[10px] text-gray-400">More</span>
            </div>
        </Card>
    )
}