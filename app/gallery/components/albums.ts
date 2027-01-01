import { readdirSync } from "node:fs";
import path from "node:path";

// Every folder in public/gallery is one album, and every picture in it is shown.
// Adding photos means copying files there: no code to change. Files are ordered by name.
//   public/gallery/impetus-9.0/01-opening-ceremony.jpg  ->  "Opening ceremony" in IMPETUS 9.0

export type Photo = { src: string; alt: string };
export type Album = { id: string; title: string; photos: Photo[] };

const ROOT = path.join(process.cwd(), "public", "gallery");
const PICTURE = /\.(jpe?g|png|webp|avif)$/i;
const byName = (a: string, b: string) => a.localeCompare(b, "en", { numeric: true });

// "01-opening-ceremony.jpg" has a real name; "IMG_2043.jpg" does not
function describe(file: string, title: string, index: number) {
  const words = file.replace(/\.\w+$/, "").replace(/^\d+[-_ ]+/, "").replace(/[-_]+/g, " ").trim();
  const camera = /^(img|dsc|dscn|pxl|photo|image|whatsapp|screenshot)\b/i.test(words) || !/[a-z]{3}/i.test(words);
  return camera ? `${title}, photo ${index + 1}` : words[0].toUpperCase() + words.slice(1);
}

export function getAlbums(): Album[] {
  return readdirSync(ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort(byName)
    .reverse() // newest edition first
    .map((folder) => {
      const title = folder.replace(/-/g, " ").toUpperCase();
      const photos = readdirSync(path.join(ROOT, folder))
        .filter((file) => PICTURE.test(file))
        .sort(byName)
        .map((file, i) => ({
          src: `/gallery/${encodeURIComponent(folder)}/${encodeURIComponent(file)}`,
          alt: describe(file, title, i),
        }));
      return { id: folder.replace(/[^\w-]+/g, "-"), title, photos };
    });
}
