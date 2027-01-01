import type { Metadata } from "next";
import { getAlbums } from "./components/albums";
import GalleryView from "./components/GalleryView";

export const metadata: Metadata = {
  title: "Gallery | IMPETUS X",
  description: "Photographs from past editions of IMPETUS, IIEST Shibpur.",
};

export default function GalleryPage() {
  return <GalleryView albums={getAlbums()} />;
}
