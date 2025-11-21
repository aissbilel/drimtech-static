import { Metadata } from "next";
import { notFound } from "next/navigation";
import prisma from "@/lib/db";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { Calendar, User } from "lucide-react";

interface BlogPostPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await prisma.blogPost.findUnique({
    where: { slug: params.slug },
  });

  if (!post) {
    return { title: "Article non trouvé" };
  }

  return {
    title: post.metaTitle || post.title,
    description: post.metaDesc || post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt || undefined,
      type: "article",
      publishedTime: post.publishedAt?.toISOString(),
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await prisma.blogPost.findUnique({
    where: { slug: params.slug, published: true },
    include: { category: true },
  });

  if (!post) {
    notFound();
  }

  // Generate table of contents from headings in content
  const headings = post.content.match(/^##\s+(.+)$/gm) || [];
  const toc = headings.map((h) => ({
    text: h.replace(/^##\s+/, ""),
    id: h
      .replace(/^##\s+/, "")
      .toLowerCase()
      .replace(/\s+/g, "-"),
  }));

  return (
    <>
      {/* Schema.org Article structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.publishedAt?.toISOString(),
            dateModified: post.updatedAt.toISOString(),
            author: {
              "@type": "Organization",
              name: "DrimTech Services",
            },
            publisher: {
              "@type": "Organization",
              name: "DrimTech Services",
            },
          }),
        }}
      />

      <article className="section-padding bg-blanc-casse">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl">
            <Breadcrumb
              items={[
                { label: "Blog", href: "/blog" },
                { label: post.title },
              ]}
            />

            <header className="mb-8">
              {post.category && (
                <Badge variant="muted" className="mb-4">
                  {post.category.name}
                </Badge>
              )}
              <h1 className="font-poppins text-3xl font-bold text-bleu-nuit md:text-4xl">
                {post.title}
              </h1>
              {post.excerpt && (
                <p className="mt-4 text-lg text-bleu-600">{post.excerpt}</p>
              )}
              <div className="mt-6 flex items-center gap-6 text-sm text-bleu-500">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {post.publishedAt && formatDate(post.publishedAt)}
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  DrimTech Services
                </div>
              </div>
            </header>

            {/* Table of Contents */}
            {toc.length > 0 && (
              <nav className="mb-8 rounded-xl bg-bleu-50 p-6">
                <h2 className="mb-4 font-poppins font-semibold text-bleu-nuit">
                  Sommaire
                </h2>
                <ul className="space-y-2">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="text-bleu-600 hover:text-bleu-nuit hover:underline"
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {/* Content */}
            <div className="prose prose-lg max-w-none prose-headings:font-poppins prose-headings:text-bleu-nuit prose-p:text-bleu-700 prose-a:text-bleu prose-strong:text-bleu-nuit">
              {post.content.split("\n").map((paragraph, i) => {
                if (paragraph.startsWith("## ")) {
                  const text = paragraph.replace(/^##\s+/, "");
                  const id = text.toLowerCase().replace(/\s+/g, "-");
                  return (
                    <h2 key={i} id={id}>
                      {text}
                    </h2>
                  );
                }
                if (paragraph.trim()) {
                  return <p key={i}>{paragraph}</p>;
                }
                return null;
              })}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
