import { fastStart } from "./video.mjs";
import sharp from "sharp";
import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import { join, extname } from "node:path";

// Postprocess static Astro pages. Originals remain intact and available in dev.
export async function optimize(root) {
  for (const film of ["introduction", "vid1"])
    await fastStart(join(root, "assets/videos", film + ".mp4"));
  const cache = new Map();
  await mkdir(join(root, "prints"), { recursive: true });
  async function variants(url) {
    if (cache.has(url)) return cache.get(url);
    const input = sharp(join(root, url)).rotate();
    const meta = await input.metadata();
    const { width, height } = meta.autoOrient ?? meta;
    const name = url.slice(15, -extname(url).length).replaceAll("/", "-");
    const sizes = [
      ...new Set([360, 720, 1200, 1920, 2560].map((w) => Math.min(width, w))),
    ];
    const sources = [];
    for (const w of sizes) {
      const path = "/prints/" + name + "-" + w + ".webp";
      await input
        .clone()
        .resize({ width: w })
        .webp({ quality: w > 1200 ? 88 : 82 })
        .toFile(join(root, path));
      sources.push(path);
    }
    const result = {
      width,
      height,
      full: sources.at(-1),
      small: sources[0],
      fallback: sources[Math.min(2, sources.length - 1)],
      srcset: sources.map((s, i) => s + " " + sizes[i] + "w").join(", "),
    };
    cache.set(url, result);
    return result;
  }
  for (const file of await readdir(root)) {
    if (!file.endsWith(".html")) continue;
    const path = join(root, file);
    let html = await readFile(path, "utf8");
    for (const [tag, src] of html.matchAll(
      /<img\b[^>]*?\ssrc="(\/assets\/images\/[^"]+\.(?:jpe?g|png))"[^>]*>/gi,
    )) {
      const image = await variants(src);
      const sizes =
        tag.includes('class="cover"') || src.endsWith("film-poster.jpg")
          ? "100vw"
          : "(max-width: 768px) 100vw, 55vw";
      const updated = tag
        .replace(/ (?:width|height)="\d+"/g, "")
        .replace(
          'src="' + src + '"',
          'width="' +
            image.width +
            '" height="' +
            image.height +
            '" data-full="' +
            image.full +
            '" data-thumb="' +
            image.small +
            '" srcset="' +
            image.srcset +
            '" sizes="' +
            sizes +
            '" src="' +
            image.fallback +
            '"',
        );
      html = html.replace(tag, updated);
    }
    await writeFile(path, html);
  }
}
