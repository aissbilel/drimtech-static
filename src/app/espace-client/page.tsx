import { redirect } from "next/navigation";
import Link from "next/link";
import { getUser } from "@/lib/supabase/server";
import prisma from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatDate } from "@/lib/utils";
import { FileText, Clock, CheckCircle, AlertCircle, Plus } from "lucide-react";

const statusConfig: Record<string, { label: string; variant: "default" | "warning" | "success" | "error" }> = {
  DRAFT: { label: "Brouillon", variant: "default" },
  PENDING_REVIEW: { label: "En attente", variant: "warning" },
  APPROVED: { label: "Approuvé", variant: "success" },
  SIGNED: { label: "Signé", variant: "success" },
  IN_PROGRESS: { label: "En cours", variant: "warning" },
  COMPLETED: { label: "Terminé", variant: "success" },
  CANCELLED: { label: "Annulé", variant: "error" },
  REJECTED: { label: "Refusé", variant: "error" },
};

export default async function ClientDashboard() {
  const user = await getUser();

  if (!user) {
    redirect("/auth/login?redirect=/espace-client");
  }

  const quotes = await prisma.quote.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 10,
    include: { items: true },
  });

  const stats = {
    total: quotes.length,
    pending: quotes.filter((q) => q.status === "PENDING_REVIEW").length,
    inProgress: quotes.filter((q) => q.status === "IN_PROGRESS").length,
    completed: quotes.filter((q) => q.status === "COMPLETED").length,
  };

  return (
    <div className="section-padding bg-blanc-casse">
      <div className="container-custom">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-poppins text-3xl font-bold text-bleu-nuit">
              Mon espace client
            </h1>
            <p className="mt-1 text-bleu-600">
              Bienvenue, gérez vos devis et suivez vos travaux
            </p>
          </div>
          <Link href="/devis">
            <Button variant="primary">
              <Plus className="mr-2 h-4 w-4" />
              Nouveau devis
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-lg bg-bleu-100 p-3">
                <FileText className="h-6 w-6 text-bleu" />
              </div>
              <div>
                <p className="text-2xl font-bold text-bleu-nuit">{stats.total}</p>
                <p className="text-sm text-bleu-600">Total devis</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-lg bg-amber-100 p-3">
                <Clock className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-bleu-nuit">{stats.pending}</p>
                <p className="text-sm text-bleu-600">En attente</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-lg bg-bleu-clair/30 p-3">
                <AlertCircle className="h-6 w-6 text-bleu" />
              </div>
              <div>
                <p className="text-2xl font-bold text-bleu-nuit">{stats.inProgress}</p>
                <p className="text-sm text-bleu-600">En cours</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-lg bg-green-100 p-3">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-bleu-nuit">{stats.completed}</p>
                <p className="text-sm text-bleu-600">Terminés</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quotes List */}
        <Card>
          <CardHeader>
            <CardTitle>Mes devis</CardTitle>
          </CardHeader>
          <CardContent>
            {quotes.length === 0 ? (
              <div className="py-12 text-center">
                <FileText className="mx-auto h-12 w-12 text-bleu-300" />
                <p className="mt-4 text-bleu-600">Aucun devis pour le moment</p>
                <Link href="/devis">
                  <Button variant="primary" className="mt-4">
                    Créer mon premier devis
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-bleu-100">
                {quotes.map((quote) => (
                  <Link
                    key={quote.id}
                    href={`/espace-client/devis/${quote.id}`}
                    className="flex items-center justify-between py-4 hover:bg-bleu-50/50 px-2 -mx-2 rounded-lg transition-colors"
                  >
                    <div>
                      <p className="font-medium text-bleu-nuit">{quote.reference}</p>
                      <p className="text-sm text-bleu-600">
                        {formatDate(quote.createdAt)} - {quote.items.length} prestation(s)
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant={statusConfig[quote.status]?.variant || "default"}>
                        {statusConfig[quote.status]?.label || quote.status}
                      </Badge>
                      <span className="font-poppins font-semibold text-bleu-nuit">
                        {formatPrice(quote.total)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
