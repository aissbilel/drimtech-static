import { redirect } from "next/navigation";
import Link from "next/link";
import { getUser } from "@/lib/supabase/server";
import prisma from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import {
  FileText,
  Users,
  Image,
  BookOpen,
  AlertTriangle,
  Euro,
  ArrowRight,
} from "lucide-react";

export default async function AdminDashboard() {
  const user = await getUser();

  if (!user) {
    redirect("/auth/login?redirect=/admin");
  }

  // Check if user is admin
  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
  });

  if (!dbUser || !["ADMIN", "SUPER_ADMIN"].includes(dbUser.role)) {
    redirect("/");
  }

  const [quotesCount, usersCount, complaintsCount, pendingQuotes, recentQuotes] =
    await Promise.all([
      prisma.quote.count(),
      prisma.user.count(),
      prisma.complaint.count({ where: { status: "OPEN" } }),
      prisma.quote.count({ where: { status: "PENDING_REVIEW" } }),
      prisma.quote.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { user: true },
      }),
    ]);

  const totalRevenue = await prisma.quote.aggregate({
    where: { status: "COMPLETED" },
    _sum: { total: true },
  });

  return (
    <div className="section-padding bg-blanc-casse">
      <div className="container-custom">
        <div className="mb-8">
          <h1 className="font-poppins text-3xl font-bold text-bleu-nuit">
            Administration
          </h1>
          <p className="mt-1 text-bleu-600">Tableau de bord</p>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-lg bg-bleu-100 p-3">
                <FileText className="h-6 w-6 text-bleu" />
              </div>
              <div>
                <p className="text-2xl font-bold text-bleu-nuit">{quotesCount}</p>
                <p className="text-sm text-bleu-600">Devis total</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-lg bg-amber-100 p-3">
                <Users className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-bleu-nuit">{usersCount}</p>
                <p className="text-sm text-bleu-600">Utilisateurs</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-lg bg-rouge-100 p-3">
                <AlertTriangle className="h-6 w-6 text-rouge" />
              </div>
              <div>
                <p className="text-2xl font-bold text-bleu-nuit">{complaintsCount}</p>
                <p className="text-sm text-bleu-600">Réclamations</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-lg bg-green-100 p-3">
                <Euro className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-bleu-nuit">
                  {formatPrice(totalRevenue._sum.total || 0)}
                </p>
                <p className="text-sm text-bleu-600">Chiffre d&apos;affaires</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link href="/admin/devis">
            <Card className="cursor-pointer hover-lift">
              <CardContent className="p-6 text-center">
                <FileText className="mx-auto h-8 w-8 text-bleu" />
                <p className="mt-2 font-medium text-bleu-nuit">Gérer les devis</p>
                {pendingQuotes > 0 && (
                  <span className="mt-1 inline-block rounded-full bg-rouge px-2 py-0.5 text-xs text-blanc-casse">
                    {pendingQuotes} en attente
                  </span>
                )}
              </CardContent>
            </Card>
          </Link>
          <Link href="/admin/services">
            <Card className="cursor-pointer hover-lift">
              <CardContent className="p-6 text-center">
                <Euro className="mx-auto h-8 w-8 text-bleu" />
                <p className="mt-2 font-medium text-bleu-nuit">Prestations & Tarifs</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/admin/galerie">
            <Card className="cursor-pointer hover-lift">
              <CardContent className="p-6 text-center">
                <Image className="mx-auto h-8 w-8 text-bleu" />
                <p className="mt-2 font-medium text-bleu-nuit">Galerie photos</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/admin/blog">
            <Card className="cursor-pointer hover-lift">
              <CardContent className="p-6 text-center">
                <BookOpen className="mx-auto h-8 w-8 text-bleu" />
                <p className="mt-2 font-medium text-bleu-nuit">Blog & Articles</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Recent Quotes */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Derniers devis</CardTitle>
            <Link href="/admin/devis">
              <Button variant="ghost" size="sm">
                Voir tout <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-bleu-100">
              {recentQuotes.map((quote) => (
                <div
                  key={quote.id}
                  className="flex items-center justify-between py-4"
                >
                  <div>
                    <p className="font-medium text-bleu-nuit">{quote.reference}</p>
                    <p className="text-sm text-bleu-600">
                      {quote.user?.name || quote.user?.email}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-poppins font-semibold text-bleu-nuit">
                      {formatPrice(quote.total)}
                    </p>
                    <p className="text-xs text-bleu-600">{quote.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
