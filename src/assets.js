import QRCode from "qrcode";
import { zipSync, strToU8 } from "fflate";
import { vector } from "./art";
import { fonts, contrast } from "./model";

export function saveFile(data, mime, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([data], { type: mime }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
export function versions(d) {
  const [bg, fg] = d.colors;
  return {
    Regular: d,
    Inverse: { ...d, colors: [fg, bg, bg] },
    Black: { ...d, colors: ["#ffffff", "#000000", "#000000"] },
    White: { ...d, colors: ["#000000", "#ffffff", "#ffffff"] },
  };
}
export function bundle(d) {
  const files = {};
  for (const [name, mark] of Object.entries(versions(d))) {
    files[name + ".svg"] = strToU8(vector(mark));
    files[name + "-transparent.svg"] = strToU8(vector(mark, true));
  }
  files["profile.svg"] = strToU8(vector({ ...d, layout: "Icon" }));
  files["guide.txt"] = strToU8(
    [
      d.name,
      d.slogan,
      fonts[d.font],
      "Background, title and icon colors",
      ...d.colors,
    ].join("\n"),
  );
  saveFile(zipSync(files), "application/zip", "brand-kit.zip");
}
export const escape = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const embed = (d, x, y, w, h) =>
  vector(d, true).replace(
    /width="\d+" height="\d+"/,
    `x="${x}" y="${y}" width="${w}" height="${h}"`,
  );
export function qr(d, value) {
  if (!value.trim()) return "";
  const { modules } = QRCode.create(value, { errorCorrectionLevel: "H" });
  const n = modules.size;
  const color =
    d.colors.slice(1).find((c) => contrast(c, "#ffffff") >= 5) || "#111111";
  let path = "";
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++)
      if (modules.get(y, x)) path += `M${x} ${y}h1v1h-1Z`;
  const s = n * 0.16;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="-4 -4 ${n + 8} ${n + 8}"><rect x="-4" y="-4" width="100%" height="100%" fill="white"/><path d="${path}" fill="${color}"/><rect x="${(n - s) / 2}" y="${(n - s) / 2}" width="${s}" height="${s}" rx=".5" fill="${d.colors[0]}"/>${embed({ ...d, layout: "Icon" }, (n - s) / 2, (n - s) / 2, s, s)}</svg>`;
}
export function animate(d, mode) {
  const animation =
    mode === "Slide in"
      ? '<animateTransform attributeName="transform" type="translate" values="-800 0;0 0;0 0" keyTimes="0;.4;1" dur="3s" repeatCount="indefinite"/>'
      : `<animate attributeName="opacity" values="${mode === "Fade out" ? "1;1;0" : mode === "Loop" ? ".2;1;.2" : "0;1;1"}" dur="3s" repeatCount="indefinite"/>`;
  return vector(d)
    .replace("<path", `<g>${animation}<path`)
    .replace("</svg>", "</g></svg>");
}
export const sizes = {
  "Business cards": [1050, 600],
  "Facebook covers": [1640, 624],
  "Instagram posts": [1080, 1080],
  "Instagram stories": [1080, 1920],
  Presentations: [1600, 900],
  Invoices: [850, 1100],
  Mockups: [1000, 860],
  Websites: [1240, 820],
};
export function layout(d, kind, form, theme) {
  const [w, h] = sizes[kind];
  const mark = theme === "Inverse" ? versions(d).Inverse : d;
  const [bg, fg, ac] = mark.colors;
  const text = (v, x, y, size, bold = false, anchor = "start") =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${Math.min(size, ((w * 0.8) / Math.max(1, v.length)) * 1.6)}" font-family="Arial,sans-serif" font-weight="${bold ? 700 : 400}" fill="${fg}">${escape(v)}</text>`;
  let inner = `<rect width="100%" height="100%" fill="${bg}"/>`;
  if (theme === "Bold")
    inner += `<circle cx="${w}" cy="0" r="${w * 0.35}" fill="${ac}" opacity=".24"/><path d="M0 ${h * 0.53}L${w * 0.55} ${h}H0Z" fill="${ac}" opacity=".18"/>`;
  if (kind === "Invoices") {
    inner +=
      embed(mark, 45, 36, 235, 150) +
      text("INVOICE", 790, 110, 54, true, "end") +
      text(form.title, 64, 310, 39, true) +
      text(form.detail, 64, 370, 26);
    inner +=
      `<path stroke="${fg}" d="M64 480H786M64 820H786"/>` +
      text(form.item, 64, 550, 23) +
      text(form.amount, 786, 550, 23, false, "end") +
      text("Total", 64, 880, 34, true) +
      text(form.amount, 786, 880, 34, true, "end") +
      text(form.contact, 64, 1030, 24);
  } else if (kind === "Mockups") {
    inner += `<rect width="100%" height="100%" fill="#e1e6ee"/><g transform="rotate(-9 500 430)"><rect x="320" y="80" width="410" height="740" rx="60" fill="#10141e" opacity=".13"/><rect x="295" y="50" width="410" height="740" rx="60" fill="${bg}" stroke="#191b28" stroke-width="14"/><rect x="435" y="68" width="130" height="30" rx="16" fill="#191b28"/>${embed(mark, 320, 210, 360, 420)}</g>`;
  } else if (kind === "Business cards") {
    inner +=
      embed(mark, 20, 90, 450, 420) +
      `<path d="M490 110V490" stroke="${fg}" opacity=".35"/>`;
    for (const [i, v] of [form.title, form.detail, form.contact].entries())
      inner += text(
        v,
        540,
        [245, 303, 405][i],
        Math.min(i ? 28 : 42, 650 / Math.max(1, v.length)),
        !i,
      );
  } else {
    inner +=
      embed(mark, w * 0.29, h * 0.06, w * 0.42, h * 0.42) +
      text(form.title, w / 2, h * 0.6, w * 0.061, true, "middle") +
      text(form.detail, w / 2, h * 0.71, w * 0.029, false, "middle") +
      text(form.contact, w / 2, h * 0.91, w * 0.023, false, "middle");
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`;
}
export function website(d, form) {
  const [bg, fg] = d.colors;
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(d.name)}</title><style>body{background:${bg};color:${fg};text-align:center;font:clamp(18px,2.3vw,36px) system-ui;margin:6vh 5%}svg{width:min(75%,520px);height:auto}h1{letter-spacing:-.04em}footer{margin:10vh 0 0;font-size:.7em}body{overflow-wrap:anywhere}</style>${vector(d)}<h1>${escape(form.title)}</h1><p>${escape(form.detail)}</p><footer>${escape(form.contact)}</footer></html>`;
}
export function source(svg) {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
export async function raster(svg) {
  const img = new Image();
  img.src = source(svg);
  await img.decode();
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  canvas.getContext("2d").drawImage(img, 0, 0);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve));
  saveFile(blob, "image/png", "design.png");
}
