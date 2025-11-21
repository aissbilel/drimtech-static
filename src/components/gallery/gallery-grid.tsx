"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface GalleryImage {
  id: string;
  url: string;
  title: string | null;
  alt: string | null;
}

interface Album {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  images: GalleryImage[];
}

interface GalleryGridProps {
  albums: Album[];
}

export function GalleryGrid({ albums }: GalleryGridProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImages, setCurrentImages] = useState<GalleryImage[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (images: GalleryImage[], index: number) => {
    setCurrentImages(images);
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const goNext = () => {
    setCurrentIndex((i) => (i + 1) % currentImages.length);
  };

  const goPrev = () => {
    setCurrentIndex((i) => (i - 1 + currentImages.length) % currentImages.length);
  };

  if (albums.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-bleu-600">Aucun album pour le moment</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-12">
        {albums.map((album) => (
          <Card key={album.id}>
            <CardHeader>
              <CardTitle>{album.name}</CardTitle>
              {album.description && (
                <p className="text-bleu-600">{album.description}</p>
              )}
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {album.images.map((image, index) => (
                  <motion.div
                    key={image.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-lg bg-bleu-100"
                    onClick={() => openLightbox(album.images, index)}
                  >
                    <div className="absolute inset-0 flex items-center justify-center bg-bleu-nuit/10 transition-colors group-hover:bg-bleu-nuit/30">
                      <span className="text-sm font-medium text-blanc-casse opacity-0 transition-opacity group-hover:opacity-100">
                        Voir
                      </span>
                    </div>
                    {image.title && (
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-bleu-nuit/80 to-transparent p-3">
                        <p className="text-sm text-blanc-casse">{image.title}</p>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-bleu-nuit/95 p-4"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute right-4 top-4 rounded-full bg-blanc-casse/10 p-2 text-blanc-casse hover:bg-blanc-casse/20"
            >
              <X className="h-6 w-6" />
            </button>

            {currentImages.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  className="absolute left-4 rounded-full bg-blanc-casse/10 p-2 text-blanc-casse hover:bg-blanc-casse/20"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  className="absolute right-4 rounded-full bg-blanc-casse/10 p-2 text-blanc-casse hover:bg-blanc-casse/20"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <div
              className="max-h-[80vh] max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-video rounded-lg bg-bleu-800 flex items-center justify-center">
                <p className="text-blanc-casse">
                  {currentImages[currentIndex]?.title || "Image"}
                </p>
              </div>
              <p className="mt-4 text-center text-blanc-casse">
                {currentIndex + 1} / {currentImages.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
