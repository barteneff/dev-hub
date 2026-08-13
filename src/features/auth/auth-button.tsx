import { auth } from "@/auth"
import { Button } from "@/components/ui/button"
import { GitHubIcon } from "@/components/icons/github"
import { signInWithGitHub, signOutAction } from "@/features/auth/actions"
import { LogOut } from "lucide-react"

export async function AuthButton() {
  const session = await auth()

  if (!session?.user) {
    return (
      <form action={signInWithGitHub}>
        <Button type="submit" variant="outline" size="sm" className="gap-2">
          <GitHubIcon className="size-3.5" />
          Sign in
        </Button>
      </form>
    )
  }

  return (
    <form action={signOutAction} className="flex items-center gap-2">
      {session.user.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={session.user.image}
          alt={session.user.name ?? "User"}
          className="size-7 rounded-full"
        />
      ) : null}
      <span className="hidden text-sm text-foreground/80 sm:inline">
        {session.user.name}
      </span>
      <Button type="submit" variant="outline" size="icon-sm">
        <LogOut />
      </Button>
    </form>
  )
}
