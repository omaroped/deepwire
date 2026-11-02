#!/usr/bin/env node
/* zoom9 -- 9x crop of a PNG. args: src out x y w h */
import sharp from "sharp";
const [src, out, x, y, w, h] = process.argv.slice(2);
const meta = await sharp(src).metadata();
const W = Math.min(Number(w), meta.width - Number(x));
const H = Math.min(Number(h), meta.height - Number(y));
await sharp(src).extract({ left: Number(x), top: Number(y), width: W, height: H })
  .resize({ width: W * 9, kernel: "nearest" }).png().toFile(out);
console.log(`ZOOM9 ${out} ${W}x${H}@${x},${y} -> ${W * 9}x${H * 9}`);
