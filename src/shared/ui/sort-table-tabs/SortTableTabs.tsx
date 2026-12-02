import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

type TabProps<T extends string> = {
    label: string;
    value: T;
    count: number;
}

type SortTableTabsProps<T extends string> = {
    value: T;
    onChange: (value: T) => void;
    tabs: TabProps<T>[];
    className?: string;
}

export function SortTableTabs<T extends string>(props: SortTableTabsProps<T>) {

    return (
        <Tabs
            value={props.value}
            onValueChange={props.onChange}
            className={cn("", props.className)}
        >
            <TabsList
                className="h-auto group-data-horizontal/tabs:h-auto hidden **:data-[slot=badge]:size-5 **:data-[slot=badge]:rounded-full **:data-[slot=badge]:bg-muted-foreground/30 **:data-[slot=badge]:px-1 @4xl/main:flex"
            >
                {props.tabs.map((tab) => (
                    <TabsTrigger
                        key={tab.value}
                        value={tab.value}
                        className="h-auto flex-none px-3 py-1.5 text-sm"
                    >
                        <span>{tab.label}</span>
                        {tab.count > 0 && (
                            <Badge
                                variant="secondary"
                            >
                                {tab.count}
                            </Badge>
                        )}
                    </TabsTrigger>
                ))}
            </TabsList>
        </Tabs>
    )
}