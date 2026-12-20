import { parse } from "opentype.js";
import { iconPath } from "./model";
import grotesk from "@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff?url";
import serif from "@fontsource/dm-serif-display/files/dm-serif-display-latin-400-normal.woff?url";
import mont from "@fontsource/montserrat/files/montserrat-latin-800-normal.woff?url";
import mono from "@fontsource/space-mono/files/space-mono-latin-700-normal.woff?url";
import play from "@fontsource/playfair-display/files/playfair-display-latin-700-normal.woff?url";
import script from "@fontsource/pacifico/files/pacifico-latin-400-normal.woff?url";
import sans from "@fontsource/inter/files/inter-latin-400-normal.woff?url";

export const fontUrls = [grotesk, serif, mont, mono, play, script, sans];
const faces = await Promise.all(
  fontUrls.map(async (url) => parse(await (await fetch(url)).arrayBuffer())),
);

export function supported(d) {
  return (
    [...d.name].every((c) => faces[d.font].hasChar(c)) &&
    [...d.slogan].every((c) => faces[6].hasChar(c))
  );
}

function lettering(text, font, x, y, w, h, space, fill) {
  if (!text.trim()) return [];
  const face = faces[font];
  const p = face.getPath(text.trim(), 0, 0, 100, {
    kerning: true,
    letterSpacing: space / 100,
  });
  const { x1, y1, x2, y2 } = p.getBoundingBox();
  const scale = Math.min(w / (x2 - x1 || 1), h / (y2 - y1 || 1), h / 55);
  return [
    {
      path: p.toPathData(2),
      x: x - (scale * (x1 + x2)) / 2,
      y: y - (scale * (y1 + y2)) / 2,
      scale,
      fill,
    },
  ];
}
// Screen, vector and raster exports use the same absolute placement.
export function artwork(d) {
  const [background, ink, accent] = d.colors;
  const side = d.layout === "Side",
    stacked = d.layout === "Stacked",
    iconOnly = d.layout === "Icon";
  const width = iconOnly ? 480 : 800,
    height = 480;
  const markSize = ((iconOnly ? 310 : stacked ? 133 : 143) * d.scale) / 100;
  const center = side ? 400 + (markSize + 28) / 2 : 400;
  const mid = stacked ? 240 + markSize / 2 + 13 : 240;
  const textWidth = side ? 682 - markSize - 30 : 680;
  const titleHeight = Math.min(
    stacked ? 91 : 133,
    ((stacked ? 73 : 99) * d.size) / 100,
    (textWidth * 1.35) / Math.max(d.name.length, 1),
  );
  const parts = [];
  if (d.layout !== "Text") {
    const x = side ? 59 : (width - markSize) / 2;
    const y = stacked
      ? 240 - (markSize + 28 + titleHeight + (d.slogan ? 41 : 0)) / 2
      : 240 - markSize / 2;
    parts.push({
      layer: iconOnly ? "profile" : "symbol",
      path: iconPath(d),
      x,
      y,
      scale: markSize / 100,
      fill: accent,
    });
  }
  if (!iconOnly) {
    parts.push(
      ...lettering(
        d.name,
        d.font,
        center,
        mid - (d.slogan ? 20 : 0),
        textWidth,
        titleHeight,
        d.spacing,
        ink,
      ).map((p) => ({ ...p, layer: "name" })),
    );
    parts.push(
      ...lettering(
        d.slogan,
        6,
        center,
        mid + titleHeight / 2 + 10,
        textWidth,
        21,
        9,
        ink,
      ).map((p) => ({ ...p, layer: "slogan" })),
    );
  }
  for (const part of parts) {
    const [dx, dy] = d.offsets?.[part.layer] || [0, 0];
    part.x += dx;
    part.y += dy;
  }
  return { background, width, height, parts };
}

export function vector(d, clear = false) {
  const { background, width, height, parts } = artwork(d);
  const bg = clear
    ? ""
    : `<rect width="100%" height="100%" fill="${background}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${bg}${parts.map((p) => `<path fill="${p.fill}" transform="translate(${p.x} ${p.y}) scale(${p.scale})" d="${p.path}"/>`).join("")}</svg>`;
}
async function pdf(d, clear) {
  const { PDFDocument, rgb } = await import("pdf-lib");
  const { background, width, height, parts } = artwork(d);
  const color = (s) =>
    rgb(...s.match(/\w\w/g).map((n) => parseInt(n, 16) / 255));
  const doc = await PDFDocument.create();
  const page = doc.addPage([width, height]);
  if (!clear) page.drawRectangle({ width, height, color: color(background) });
  for (const p of parts)
    page.drawSvgPath(p.path, {
      x: p.x,
      y: height - p.y,
      scale: p.scale,
      color: color(p.fill),
    });
  return new Blob([await doc.save()], { type: "application/pdf" });
}
export async function download(d, type, clear = false, size = 2400) {
  let blob = new Blob([vector(d, clear)], { type: "image/svg+xml" });
  if (type === "pdf") blob = await pdf(d, clear);
  if (type === "png") {
    const img = new Image();
    img.src = URL.createObjectURL(blob);
    try {
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = Math.round((size * img.height) / img.width);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      blob = await new Promise((resolve) => canvas.toBlob(resolve));
    } finally {
      URL.revokeObjectURL(img.src);
    }
  }
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${d.name.replace(/[^a-z0-9]+/gi, "-") || "logo"}${d.layout === "Icon" ? "-icon" : ""}.${type}`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
