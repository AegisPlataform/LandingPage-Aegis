import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogSource } from "@/lib/source";
import { getMDXComponents } from "@/mdx-components";

function formatDate(value?: string): string {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default async function Page(props: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await props.params;
  if (!slug || slug.length === 0) return <BlogIndex />;

  const page = blogSource.getPage(slug);
  if (!page) notFound();

  const MDXContent = page.data.body;
  const meta = [formatDate(page.data.date), page.data.author].filter(Boolean).join(" · ");

  return (
    <article>
      <Link href="/blog" style={{ fontSize: 14, opacity: 0.7, textDecoration: "none" }}>
        ← Blog
      </Link>
      <header style={{ margin: "16px 0 32px" }}>
        <h1 style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.01em", margin: "0 0 8px" }}>{page.data.title}</h1>
        {meta && <p style={{ opacity: 0.7, fontSize: 14, margin: 0 }}>{meta}</p>}
        {page.data.description && (
          <p style={{ opacity: 0.85, fontSize: 18, margin: "12px 0 0" }}>{page.data.description}</p>
        )}
      </header>
      <div className="prose">
        <MDXContent components={getMDXComponents()} />
      </div>
    </article>
  );
}

function BlogIndex() {
  const posts = blogSource
    .getPages()
    .filter((p) => !p.data.draft)
    .sort((a, b) => (b.data.date ?? "").localeCompare(a.data.date ?? ""));

  return (
    <div>
      <h1 style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.01em", margin: "0 0 8px" }}>Blog</h1>
      <p style={{ opacity: 0.7, margin: "0 0 32px" }}>Product updates, security notes and how we think about non-custodial automation.</p>
      {posts.length === 0 && <p style={{ opacity: 0.7 }}>No posts yet.</p>}
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 28 }}>
        {posts.map((p) => (
          <li key={p.url}>
            {p.data.date && (
              <div style={{ fontSize: 13, opacity: 0.6, marginBottom: 4 }}>{formatDate(p.data.date)}</div>
            )}
            <Link href={p.url} style={{ fontSize: 20, fontWeight: 650, textDecoration: "none" }}>
              {p.data.title}
            </Link>
            {p.data.description && <p style={{ opacity: 0.75, margin: "6px 0 0" }}>{p.data.description}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function generateStaticParams() {
  return blogSource.generateParams();
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  if (!slug || slug.length === 0) {
    return { title: "Blog — Aegis", description: "Product updates and security notes from Aegis." };
  }
  const page = blogSource.getPage(slug);
  if (!page) notFound();
  return { title: page.data.title, description: page.data.description };
}
