import { auth } from "@/auth";
import { GitHubIcon } from "@/components/icons/github";
import { Button } from "@/components/ui/button";
import { signInWithGitHub } from "@/features/auth/actions";
import { AuthSignDialog } from "@/features/auth/ui/AuthDialog";
import { getUserRepos } from "@/lib/github";
import { GitHeatmap } from "@/widgets/git-heatmap";
import { GithubProfile } from "@/widgets/github-profile";
import { RecentRepos } from "@/widgets/recent-repos";
import { TaskOverview } from "@/widgets/task-overview";
import { WelcomeHeader } from "@/widgets/welcome-header";

export default async function Home() {
  const session = await auth()

  if (!session) {
    return (
      <AuthSignDialog
        title="GitHub"
        description="Sign in with GitHub to see your repositories."
        action={
          <Button type="submit" className="gap-2" onClick={signInWithGitHub}>
            <GitHubIcon className="size-4" />
            Sign in with GitHub
          </Button>
        }
      />
    )
  }

  const { data: repos, error } = await getUserRepos(30)

  if (error === "unauthorized") {
    return (
      <AuthSignDialog
        title="GitHub"
        description="Sign in with GitHub to see your repositories."
        action={
          <Button type="submit" className="gap-2" onClick={signInWithGitHub}>
            <GitHubIcon className="size-4" />
            Sign in with GitHub
          </Button>
        }
      />
    )
  }

  if (error) {
    return (
      <AuthSignDialog
        title="Authentication error"
        description="An error occurred while authenticating. Please try again."
        action={
          <Button type="submit" className="gap-2">
            <GitHubIcon className="size-4" />
            Sign in with GitHub
          </Button>
        }
      />
    )
  }

  return (
    <div className="w-full flex-1 overflow-y-auto p-6">
      <WelcomeHeader name={session.user?.name ?? ""} />
      <div className="grid grid-cols-[1fr] gap-4">
        <div className="w-full flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <GithubProfile />
            <TaskOverview />
          </div>
          <RecentRepos repos={repos} />
          <GitHeatmap />
        </div>
      </div>
    </div>
  );
}
