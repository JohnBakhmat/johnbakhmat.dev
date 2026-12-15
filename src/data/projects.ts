import { z } from "astro/zod";

const GITHUB_USER = "JohnBakhmat";
const LIMIT = 6;

export const Repo = z.object({
  name: z.string(),
  description: z.string(),
  url: z.url(),
  stars: z.number(),
  languages: z.array(z.string()),
});
export type Repo = z.infer<typeof Repo>;

const PinnedResponse = z.object({
  data: z.object({
    user: z.object({
      pinnedItems: z.object({
        nodes: z.array(
          z.object({
            name: z.string(),
            description: z.string().nullable(),
            url: z.string(),
            stargazerCount: z.number(),
            languages: z.object({ nodes: z.array(z.object({ name: z.string() })) }),
          }),
        ),
      }),
    }),
  }),
});

const RestRepos = z.array(
  z.object({
    name: z.string(),
    description: z.string().nullable(),
    html_url: z.string(),
    stargazers_count: z.number(),
    language: z.string().nullable(),
    fork: z.boolean(),
    archived: z.boolean(),
  }),
);

/** Pinned repos via GraphQL (needs a token, e.g. GITHUB_TOKEN in CI). */
const fetchPinned = async (token: string): Promise<Repo[]> => {
  const query = `{
    user(login: "${GITHUB_USER}") {
      pinnedItems(first: ${LIMIT}, types: REPOSITORY) {
        nodes { ... on Repository {
          name description url stargazerCount
          languages(first: 3, orderBy: { field: SIZE, direction: DESC }) { nodes { name } }
        } }
      }
    }
  }`;
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "User-Agent": "johnbakhmat.dev-build" },
    body: JSON.stringify({ query }),
  });
  if (!res.ok) throw new Error(`GitHub GraphQL ${res.status}`);
  const json = PinnedResponse.parse(await res.json());
  return json.data.user.pinnedItems.nodes.map((r) => ({
    name: r.name,
    description: r.description ?? "",
    url: r.url,
    stars: r.stargazerCount,
    languages: r.languages.nodes.map((l) => l.name),
  }));
};

/** Fallback without a token: top public, non-fork repos by stars. */
const fetchTopPublic = async (): Promise<Repo[]> => {
  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`,
    { headers: { "User-Agent": "johnbakhmat.dev-build" } },
  );
  if (!res.ok) throw new Error(`GitHub REST ${res.status}`);
  return RestRepos.parse(await res.json())
    .filter((r) => !r.fork && !r.archived && r.description && r.name !== "johnbakhmat.dev")
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, LIMIT)
    .map((r) => ({
      name: r.name,
      description: r.description ?? "",
      url: r.html_url,
      stars: r.stargazers_count,
      languages: r.language ? [r.language] : [],
    }));
};

/** Runs at build time. Never throws: an empty list renders the fallback message. */
export const getProjects = async (): Promise<Repo[]> => {
  const token = process.env.GITHUB_TOKEN;
  try {
    if (token) return await fetchPinned(token);
  } catch (error) {
    console.warn("[projects] pinned fetch failed, falling back:", error);
  }
  try {
    return await fetchTopPublic();
  } catch (error) {
    console.warn("[projects] public repo fetch failed:", error);
    return [];
  }
};
