import { Metadata } from "next";
import prisma from "@/lib/db";
import { SectionHeader } from "@/components/ui/section-header";
import { GalleryGrid } from "@/components/gallery/gallery-grid";

export const metadata: Metadata = {
  title: "Galerie Photos",
  description: "Découvrez nos réalisations : plomberie, électricité, rénovation cuisine et salle de bain.",
};

export default async function GalleriePage() {
  const albums = await prisma.galleryAlbum.findMany({
    orderBy: { order: "asc" },
    include: {
      images: {
        orderBy: { order: "asc" },
        take: 6,
      },
    },
  });

  return (
    <div className="section-padding bg-blanc-casse">
      <div className="container-custom">
        <SectionHeader
          title="Nos Réalisations"
          subtitle="Découvrez nos projets récents"
        />
        <GalleryGrid albums={albums} />
      </div>
    </div>
  );
}
