"use client"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { FC, useEffect, useState } from "react"

export const ThemeButton: FC = () => {

    const { resolvedTheme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    const toggleTheme = () => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark")
    }

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    return (
        <button
            type="button"
            onClick={toggleTheme}
            className="flex size-8 items-center justify-center rounded-xl text-foreground/70 transition-all duration-150 ease-linear hover:bg-sidebar-accent hover:text-accent-foreground"
        >
            {!mounted ? (
                <Sun size={16} />
            ) : (
                resolvedTheme === "dark" ? <Sun size={16} /> : <Moon size={16} />
            )}
        </button>
    )
}