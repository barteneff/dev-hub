import { ChevronDown, Filter } from "lucide-react"
import { FC } from "react"

export const ToolbarPage: FC = () => {
    return (
        <div className="flex items-center gap-3 mb-4 shrink-0">
            <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
                {/* {tabs.map((tab) => (
                    <button key={tab.key}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === tab.key ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                        {tab.label}
                        <span className={`text-[10px] px-1 rounded-md ${filter === tab.key ? "bg-gray-100 text-gray-600" : "bg-gray-200 text-gray-400"}`}>{tab.count}</span>
                    </button>
                ))} */}
            </div>
            <div className="ml-auto flex items-center gap-2">
                <div className="relative">
                    <select value={"priority"}
                        className="appearance-none pl-3 pr-7 py-1.5 text-xs text-gray-600 bg-white border border-gray-100 rounded-xl cursor-pointer hover:border-gray-200 transition-colors outline-none">
                        <option value="priority">Sort: Priority</option>
                        <option value="due">Sort: Due date</option>
                        <option value="project">Sort: Project</option>
                    </select>
                    <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-gray-600 bg-white border border-gray-100 rounded-xl hover:border-gray-200 transition-colors">
                    <Filter size={12} /> Filter
                </button>
            </div>
        </div>
    )
}