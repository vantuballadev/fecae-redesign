import sharp from "sharp";

const src = "public/images/fecae-logo.webp";

// Full lockup with the surrounding white trimmed away — used where the
// wordmark needs to be legible (footer, print, social).
await sharp(src)
  .trim({ threshold: 12 })
  .resize({ width: 1000, withoutEnlargement: true })
  .png()
  .toFile("public/images/fecae-logo-full.png");

// The puzzle symbol alone, cropped from the same official file for the
// compact header lockup. Nothing is recoloured or redrawn.
const trimmed = await sharp(src).trim({ threshold: 12 }).toBuffer({ resolveWithObject: true });
const { width, height } = trimmed.info;

const mark = await sharp(trimmed.data)
  .extract({ left: 0, top: 0, width, height: Math.round(height * 0.62) })
  .trim({ threshold: 12 })
  .toBuffer({ resolveWithObject: true });

await sharp(mark.data)
  .resize({ width: 480, withoutEnlargement: true })
  .png()
  .toFile("public/images/fecae-mark.png");

console.log(
  JSON.stringify(
    { trimmed: { width, height }, mark: mark.info, ok: true },
    null,
    2,
  ),
);
