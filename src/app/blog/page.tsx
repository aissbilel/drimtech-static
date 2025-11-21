import { Metadata } from "next";
import Link from "next/link";
import prisma from "@/lib/db";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { ArrowRight, Calendar } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog",
  description: "Conseils, astuces et actualités sur la plomberie, l'électricité et la rénovation.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
    include: { category: true },
  });

  return (
    <div className="section-padding bg-blanc-casse">
      <div className="container-custom">
        <SectionHeader
          title="Blog"
          subtitle="Conseils et actualités pour vos travaux"
        />

        {posts.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-bleu-600">Aucun article pour le moment</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <Card className="h-full cursor-pointer hover-lift">
                  <div className="aspect-video bg-gradient-to-br from-bleu-nuit to-bleu rounded-t-xl" />
                  <CardHeader>
                    {post.category && (
                      <Badge variant="muted" className="w-fit">
                        {post.category.name}
                      </Badge>
                    )}
                    <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {post.excerpt && (
                      <p className="mb-4 line-clamp-3 text-sm text-bleu-600">
                        {post.excerpt}
                      </p>
                    )}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-bleu-500">
                        <Calendar className="h-3 w-3" />
                        {post.publishedAt && formatDate(post.publishedAt)}
                      </div>
                      <span className="flex items-center text-sm font-medium text-rouge">
                        Lire <ArrowRight className="ml-1 h-4 w-4" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
