import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Shared by the opengraph-image routes so generated share-preview images
// use the site's actual handwriting font instead of a generic default.
export async function loadKalamFonts() {
  const [regular, bold] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Kalam-Regular.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Kalam-Bold.ttf")),
  ]);

  return [
    { name: "Kalam", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Kalam", data: bold, weight: 700 as const, style: "normal" as const },
  ];
}
