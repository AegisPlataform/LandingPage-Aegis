import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";

// Node runtime: this route commits/writes an MDX file for a blog post.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CONTENT_DIR = "content/blog";
const GH_API_VERSION = "2022-11-28";

const bodySchema = z.object({
  ref: z.string().optional(),
  title: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional().default(""),
  body: z.string().min(1),
  language: z.string().optional(),
  publishedAt: z.string().optional(),
});

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status });
}

function tokensMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

// Re-slugify defensively so a caller can never write outside content/blog.
function safeSlug(input: string): string {
  const s = input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/^-+|-+$/g, "");
  return s || "post";
}

function isoOrNow(value?: string): string {
  if (value) {
    const d = new Date(value);
    if (!Number.isNaN(d.getTime())) return d.toISOString();
  }
  return new Date().toISOString();
}

// JSON.stringify yields a safe double-quoted YAML scalar for arbitrary text.
function buildMDX(input: {
  title: string;
  description: string;
  date: string;
  language?: string;
  body: string;
}): string {
  const frontmatter = [
    "---",
    `title: ${JSON.stringify(input.title)}`,
    `description: ${JSON.stringify(input.description)}`,
    `date: ${JSON.stringify(input.date)}`,
    `author: ${JSON.stringify("Aegis")}`,
    ...(input.language ? [`language: ${JSON.stringify(input.language)}`] : []),
    "---",
    "",
  ].join("\n");
  return frontmatter + input.body.trimEnd() + "\n";
}

// "auto": use GitHub when a repo + token are configured (the Vercel path),
// otherwise write to the local filesystem (the dev path).
function resolveSink(): "github" | "fs" {
  const explicit = process.env.BLOG_SINK?.toLowerCase();
  if (explicit === "github" || explicit === "fs") return explicit;
  return process.env.BLOG_GIT_REPO && process.env.BLOG_GIT_TOKEN ? "github" : "fs";
}

async function writeToFs(slug: string, content: string): Promise<void> {
  const dir = path.join(process.cwd(), ...CONTENT_DIR.split("/"));
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, `${slug}.mdx`), content, "utf8");
}

class GitHubError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

// Commit content/blog/<slug>.mdx via the GitHub Contents API (upsert): GET the
// current blob sha (if any), then PUT the new content. On Vercel this triggers a
// redeploy so the post goes live. The token is never logged or returned.
async function commitToGitHub(
  slug: string,
  content: string,
): Promise<{ commit: string | null; created: boolean }> {
  const repo = process.env.BLOG_GIT_REPO!; // "owner/repo"
  const token = process.env.BLOG_GIT_TOKEN!;
  const branch = process.env.BLOG_GIT_BRANCH || "main";
  const authorName = process.env.BLOG_GIT_AUTHOR_NAME || "Aegis Marketing";
  const authorEmail = process.env.BLOG_GIT_AUTHOR_EMAIL || "blog-bot@aegis.local";

  const filePath = `${CONTENT_DIR}/${slug}.mdx`;
  const base = `https://api.github.com/repos/${repo}/contents/${filePath}`;
  const headers = {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token}`,
    "X-GitHub-Api-Version": GH_API_VERSION,
    "User-Agent": "aegis-marketing-blog-publisher",
  };

  // Look up the existing blob sha (required to update; absent means create).
  let sha: string | undefined;
  const getRes = await fetch(`${base}?ref=${encodeURIComponent(branch)}`, { headers });
  if (getRes.status === 200) {
    const existing = (await getRes.json()) as { sha?: string };
    sha = existing.sha;
  } else if (getRes.status !== 404) {
    throw new GitHubError(getRes.status, (await getRes.text()).slice(0, 500));
  }

  const putRes = await fetch(base, {
    method: "PUT",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({
      message: `blog: publish ${slug}`,
      content: Buffer.from(content, "utf8").toString("base64"),
      branch,
      committer: { name: authorName, email: authorEmail },
      author: { name: authorName, email: authorEmail },
      ...(sha ? { sha } : {}),
    }),
  });
  if (putRes.status !== 200 && putRes.status !== 201) {
    throw new GitHubError(putRes.status, (await putRes.text()).slice(0, 500));
  }
  const result = (await putRes.json()) as { commit?: { sha?: string } };
  return { commit: result.commit?.sha ?? null, created: putRes.status === 201 };
}

export async function POST(req: Request) {
  const expected = process.env.BLOG_PUBLISH_TOKEN;
  if (!expected) {
    return json({ error: "blog publishing is not configured" }, 503);
  }
  const auth = req.headers.get("authorization") ?? "";
  const provided = auth.replace(/^Bearer\s+/i, "").trim();
  if (!provided || !tokensMatch(provided, expected)) return json({ error: "unauthorized" }, 401);

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return json({ error: "invalid JSON body" }, 400);
  }
  const parsed = bodySchema.safeParse(payload);
  if (!parsed.success) {
    return json({ error: "invalid body", issues: parsed.error.issues }, 400);
  }
  const { title, slug, description, body, language, publishedAt } = parsed.data;

  const finalSlug = safeSlug(slug);
  const mdx = buildMDX({ title, description, date: isoOrNow(publishedAt), language, body });
  const url = `/blog/${finalSlug}`;
  const sink = resolveSink();

  try {
    if (sink === "github") {
      const { commit, created } = await commitToGitHub(finalSlug, mdx);
      // The post goes live after the commit's redeploy finishes.
      return json({ url, id: finalSlug, sink, commit, created, pending: true });
    }
    await writeToFs(finalSlug, mdx);
    return json({ url, id: finalSlug, sink });
  } catch (err) {
    if (err instanceof GitHubError) {
      return json({ error: "github commit failed", status: err.status, detail: err.message }, 502);
    }
    return json(
      { error: "failed to publish post", detail: err instanceof Error ? err.message : String(err) },
      500,
    );
  }
}
