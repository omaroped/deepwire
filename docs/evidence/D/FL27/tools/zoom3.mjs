#!/usr/bin/env node
/* zoom3 -- full-width 3x strip of a PNG. args: src out y [h]
   (rebuilt inside the clone after the /tmp wipes, Director 10:30) */
import sharp from "sharp";
const [src, out, y, h] = process.argv.slice(2);
const meta = await sharp(src).metadata();
const top = Number(y || 0);
const H = Math.min(Number(h || meta.height), meta.height - top);
await sharp(src).extract({ left: 0, top, width: meta.width, height: H })
  .resize({ width: meta.width * 3, kernel: "nearest" }).png().toFile(out);
console.log(`ZOOM3 ${out} ${meta.width}x${H}@y${top} -> ${meta.width * 3}x${H * 3}`);
