"use client"
import { FC, useEffect, useState } from "react"

type Props = {
    value: string;
    onChange: (value: string) => void;
}

export const HeaderInput: FC<Props> = ({
    value,
    onChange,
}) => {

    const [name, setName] = useState<string>(value);
    const [editingName, setEditingName] = useState(false);

    const onKeyDownChangeName = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            onChange(name)
            setEditingName(false);
        }
        if (e.key === "Escape") {
            setName(value);
            setEditingName(false)
        }
    }

    const finishEditing = () => {
        onChange(name)
        setEditingName(false)
    }

    useEffect(() => {
        setName(value)
    }, [])

    return (
        editingName ? (
            <input value={name} onChange={(e) => setName(e.target.value)}
                onBlur={finishEditing}
                onKeyDown={onKeyDownChangeName}
                autoFocus
                className="w-full text-2xl font-bold text-foreground outline-none border-b-2 border-blue-300 pb-1 bg-transparent" />
        ) : (
            <h1 onClick={() => setEditingName(true)}
                className="pb-1.5 text-2xl font-bold text-foreground cursor-text hover:opacity-80 transition-opacity">
                {value}
            </h1>
        )
    )
}