import { Octokit } from "@octokit/rest"
import { auth } from "@/auth"
import { cache } from "react"

type ContributionLevel = "NONE" | "FIRST_QUARTILE" | "SECOND_QUARTILE" | "THIRD_QUARTILE" | "FOURTH_QUARTILE"

export type ContributionCalendarDay = {
  color: string;
  contributionCount: bigint;
  contributionLevel: ContributionLevel;
  date: string;
  weekday: bigint;
}

export type ContributionCalendarWeek = {
  contributionDays: ContributionCalendarDay[];
  firstDay: string;
}

export type ContributionCalendarMonth = {
  firstDay: string;
  name: string;
  totalWeeks: bigint;
  year: bigint;
}

export type ContributionCalendar = {
  colors: string[];
  isHalloween?: boolean;
  months: ContributionCalendarMonth[];
  totalContributions: bigint;
  weeks: ContributionCalendarWeek[];
}

export type ContributionsCollection = {
  contributionCalendar: ContributionCalendar;
}

export async function getOctokit() {
  const session = await auth()

  if (!session?.accessToken) {
    return null
  }

  return new Octokit({ auth: session.accessToken })
}

export const getAuthenticatedUser = cache(async () => {
  const octokit = await getOctokit()
  if (!octokit) return null

  const { data } = await octokit.rest.users.getAuthenticated()
  return data
})

export const getUserRepos = cache(async (perPage = 20) => {
  const octokit = await getOctokit()
  if (!octokit) return { data: null, error: "unauthorized" as const }

  try {
    const { data } = await octokit.rest.repos.listForAuthenticatedUser({
      sort: "updated",
      per_page: perPage,
    })

    return { data, error: null }
  } catch (e) {
    return { data: null, error: "fetch_failed" as const}
  }
})

export const getContributions = cache(async (): Promise<{
  data: ContributionCalendar | null;
  error: null | undefined;
} | {
  data: null;
  error: "fetch_failed" | "unauthorized" | undefined;
}> => {

  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            colors,
            isHalloween,
            weeks {
              contributionDays {
                date
                contributionCount
                color
                contributionLevel
                weekday
              }
            }
          }
        }
      }
    }
  `
  const octokit = await getOctokit()

  if (!octokit) return { data: null, error: "unauthorized" as const }

  const { viewer: { login } } = await octokit.graphql<{ viewer: { login: string } }>(
    `{
      viewer {
        login
      }
    }`
  );

  try {
    const { user }: { user: { contributionsCollection: ContributionsCollection}}  = await octokit.graphql(query, { login: login })
    
    const { contributionCalendar } = user.contributionsCollection;

    return { data: contributionCalendar, error: null }

  } catch (e) {
    return { data: null, error: "fetch_failed" as const}
  }
})