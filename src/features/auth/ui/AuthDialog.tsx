import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { FC, ReactNode } from "react"

export const AuthSignDialog: FC<{
    title: string;
    description: string;
    action: ReactNode;
}> = ({
    title,
    description,
    action
}) => {
        return (
            <AlertDialog open={true}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>{title}</AlertDialogTitle>
                        <AlertDialogDescription>
                            {description}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    {action}
                </AlertDialogContent>
            </AlertDialog>
        )
    }