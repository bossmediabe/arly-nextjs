// One-off: derive logo + favicon variants from /kaynak and the v2 logo.
import sharp from "sharp";
const full = "public/images/brand/logo-full.png"; // 1479x1107, transparent
const mono = await sharp(full).extract({ left: 340, top: 55, width: 760, height: 640 }).png().toBuffer();
await sharp(mono).resize({ height: 240 }).png().toFile("public/brand/monogram-silver.png");
const { width, height } = await sharp(mono).metadata();
const dark = await sharp({ create: { width, height, channels: 4, background: "#1d242c" } })
  .composite([{ input: mono, blend: "dest-in" }])
  .png()
  .toBuffer();
await sharp(dark).resize({ height: 240 }).png().toFile("public/brand/monogram-dark.png");

const src = "kaynak/favıcon.png"; // 4800x3584, dark bg
const fm = await sharp(src).metadata();
const side = Math.round(fm.height * 0.34);
const cx = Math.round(fm.width * 0.497), cy = Math.round(fm.height * 0.416);
const sqBuf = await sharp(src)
  .extract({ left: Math.round(cx - side / 2), top: Math.round(cy - side / 2), width: side, height: side })
  .png()
  .toBuffer();
for (const s of [32, 180, 192, 512]) await sharp(sqBuf).resize(s, s).png().toFile(`public/brand/icon-${s}.png`);
await sharp(sqBuf).resize(48, 48).png().toFile("public/favicon.png");
await sharp("src/assets/intro.jpeg").resize(1200, 630, { fit: "cover" }).jpeg({ quality: 82 }).toFile("public/og-image.jpg");
console.log("done");
