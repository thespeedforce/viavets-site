import { access, copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import sharp from "sharp";

const original = "public/brand/via-logo-original.jpg";
const display = "public/brand/via-logo.jpg";

await mkdir("public/brand", { recursive: true });

try {
  await access(original);
} catch {
  await copyFile(display, original);
}

await sharp(original)
  .resize({ width: 1200, withoutEnlargement: true })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(`${display}.tmp`);
await copyFile(`${display}.tmp`, display);
await rm(`${display}.tmp`);

async function squareFrom(input, size, file) {
  const fitted = await sharp(input)
    .resize({
      width: size - Math.round(size * 0.12),
      height: size - Math.round(size * 0.12),
      fit: "inside",
    })
    .png()
    .toBuffer();
  await sharp({
    create: { width: size, height: size, channels: 4, background: "#ffffff" },
  })
    .composite([{ input: fitted, gravity: "centre" }])
    .png()
    .toFile(file);
}

const monogram = await sharp(original).extract({ left: 600, top: 70, width: 440, height: 420 }).png().toBuffer();

await squareFrom(monogram, 16, "public/favicon-16.png");
await squareFrom(monogram, 32, "public/favicon-32.png");
await squareFrom(monogram, 180, "public/apple-touch-icon.png");
await squareFrom(monogram, 192, "public/icon-192.png");
await squareFrom(monogram, 512, "public/icon-512.png");

await writeFile("public/favicon.ico", pngIco([await readFile("public/favicon-16.png"), await readFile("public/favicon-32.png")]));

function pngIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map((png) => {
    const width = png.readUInt32BE(16);
    const height = png.readUInt32BE(20);
    const entry = Buffer.alloc(16);
    entry.writeUInt8(width >= 256 ? 0 : width, 0);
    entry.writeUInt8(height >= 256 ? 0 : height, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...pngs]);
}

const logo = await sharp(original).resize({ width: 980, fit: "inside" }).png().toBuffer();
await sharp({
  create: { width: 1200, height: 630, channels: 3, background: "#ffffff" },
})
  .composite([{ input: logo, gravity: "centre" }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile("public/og.jpg");

await writeFile(
  "public/site.webmanifest",
  JSON.stringify(
    {
      name: "Veteran Impact Alliance",
      short_name: "VIA",
      start_url: "/",
      display: "standalone",
      background_color: "#ffffff",
      theme_color: "#101E2C",
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    },
    null,
    2,
  ),
);

console.log("favicons written");
