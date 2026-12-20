// Marks are filled paths in a 100-unit square. Order is stable for saved designs.
function petals(n) {
  return Array.from({ length: n }, (_, i) => {
    const p = (x, y) => {
      const a = (i * Math.PI * 2) / n;
      return [
        50 + x * Math.cos(a) - y * Math.sin(a),
        50 + y * Math.cos(a) + x * Math.sin(a),
      ]
        .map((v) => v.toFixed(2))
        .join(" ");
    };
    return `M${p(0, 9)} Q${p(-19, 46)} ${p(0, 49)} Q${p(19, 46)} ${p(0, 9)}Z`;
  }).join(" ");
}
export const symbols = [
  ["Bloom", "flower beauty yoga wellness spa garden botanical", petals(10)],
  [
    "Wave",
    "music ocean wave sea water surf audio sound",
    [12, 35, 58]
      .map(
        (y) =>
          `M3 ${y + 9} Q26 ${y - 10} 50 ${y + 6} T97 ${y + 2} V${y + 17} Q74 ${y + 36} 50 ${y + 20} T3 ${y + 24}Z`,
      )
      .join(" "),
  ],
  [
    "Summit",
    "hike outdoors peak mountain travel camp",
    "M2 85L45 10L69 52L60 68L45 42L20 85Z M30 85L45 59L60 85Z M66 85L85 52L99 85Z",
  ],
  [
    "Sprout",
    "nature plant leaf food healthy farm organic green",
    "M49 98C49 27 61 21 97 5Q102 63 60 62L82 28Q58 49 56 98Z M44 82Q-1 80 3 26Q43 34 44 70L17 45Z",
  ],
  [
    "Spark",
    "star luxury creative light magic jewelry studio",
    "M50 1Q54 46 99 50Q54 54 50 99Q46 54 1 50Q46 46 50 1Z M80 2Q81 17 96 18Q81 19 80 34Q79 19 64 18Q79 17 80 2Z",
  ],
  [
    "Pulse",
    "tech audio music studio digital software data ai",
    [25, 54, 88, 63, 40, 72, 36]
      .map((h, i) => `M${3 + i * 14} ${50 - h / 2}h10v${h}h-10Z`)
      .join(" "),
  ],
  [
    "Orbit",
    "space planet future science circle technology",
    "M5 50A45 45 0 1 1 95 50A45 45 0 1 1 5 50 M23 50A27 27 0 1 0 77 50A27 27 0 1 0 23 50M36 50A14 14 0 1 1 64 50A14 14 0 1 1 36 50",
  ],
  [
    "Arc",
    "architecture home real estate build house interior",
    "M5 94V48A45 45 0 0 1 95 48V94H79V48A29 29 0 0 0 21 48V94Z M30 94V48A20 20 0 0 1 70 48V94H54V48A4 4 0 0 0 46 48V94Z",
  ],
  [
    "Bolt",
    "energy electric fitness sports gym fast power",
    "M59 0L7 58H42L31 100L94 34H56L76 0Z",
  ],
  [
    "Brew",
    "coffee tea bakery cafe restaurant drink",
    "M8 39H74V45Q107 43 95 68Q88 81 68 78Q45 108 16 80Q8 69 8 39M74 54L72 70Q91 68 87 56Q85 54 74 54M36 33Q19 29 32 13L36 2Q48 10 39 22ZM55 33Q43 29 52 15L54 7Q65 14 58 23Z",
  ],
  ["Petal", "fashion floral art design", petals(6)],
  [
    "Kite",
    "flight delivery bird air airplane speed",
    "M2 37L99 4L68 97L43 63L85 19L33 54Z M34 63L45 77L32 90Z",
  ],
  [
    "Heart",
    "care health family love pet heart",
    "M50 92L12 54C-16 18 25 -10 50 23C75 -10 116 18 88 54Z",
  ],
  [
    "Stack",
    "agency finance business banking consulting blocks",
    "M5 26L50 4L95 26L50 48Z M5 36L50 58L95 36V53L50 75L5 53Z M5 63L50 85L95 63V78L50 100L5 78Z",
  ],
  ["Sun", "sun solar beach summer dawn", petals(16)],
  [
    "Shield",
    "law secure legal safety trust",
    "M50 3L92 19V44Q92 75 50 98V78Q75 63 75 42V30L50 20V78Q25 63 25 42V30L50 20Z M8 19L50 3V20L25 30V42Q25 63 50 78V98Q8 75 8 44Z",
  ],
];
export const palettes = {
  Simple: [
    "ffffff 181823 181823",
    "f0f0f0 28323c 607489",
    "21252b ffffff ffffff",
  ],
  Vibrant: [
    "5621cd ffffff ffbff2",
    "ff572a 26131e fff2cf",
    "ffd668 16113e 5133ae",
    "1555e6 ffffff 99fbe3",
  ],
  Organic: [
    "e6ead7 244932 45664a",
    "0b4b42 fbf2df cfea85",
    "f3e1cb 6a3a28 b44d36",
    "fff9eb 264632 779246",
  ],
  "High Contrast": [
    "030303 f9ff62 f9ff62",
    "f2ff00 050505 050505",
    "ffffff 000000 e0290d",
  ],
  Dark: [
    "151e34 ffffff 97b7ff",
    "24182c fff0eb efae74",
    "091e22 ccf5e7 59dac8",
  ],
  "Soft pastel": [
    "ffdad5 513046 c15163",
    "cceef1 203449 407895",
    "ece2ff 322242 8b5cc6",
    "fff1bd 4e3b2b 98532a",
  ],
};
export const colors = (s) => s.split(" ").map((v) => "#" + v);
export const fonts = [
  "Space Grotesk",
  "DM Serif Display",
  "Montserrat",
  "Space Mono",
  "Playfair Display",
  "Pacifico",
];
export const example = {
  name: "Onda",
  slogan: "A world of sound",
  icon: 1,
  font: 0,
  layout: "Stacked",
  size: 100,
  scale: 100,
  spacing: 0,
  colors: colors(palettes.Vibrant[0]),
};
function seed(s) {
  return [...s].reduce(
    (n, c) => (Math.imul(n, 31) + c.codePointAt(0)) >>> 0,
    17,
  );
}
export function generate({ name, slogan, keywords, style }, index) {
  const n = seed(name + keywords);
  const terms = keywords
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter(Boolean);
  const hits = symbols.flatMap(([, words], i) =>
    terms.some((t) => words.split(" ").includes(t)) ? [i] : [],
  );
  const options = palettes[style];
  const icon =
    hits.length && index % 3 !== 2
      ? hits[(index - Math.floor(index / 3)) % hits.length]
      : (index * 7 + n) % symbols.length;
  return {
    ...example,
    motif:
      index % 3 === 2 || (!hits.length && index % 2 === 0)
        ? seed(name + keywords + index)
        : null,
    name: name.trim(),
    slogan: slogan.trim(),
    icon,
    colors: colors(options[(index + n) % options.length]),
    font: (n + index + Math.floor(index / 6)) % fonts.length,
    layout: [
      "Stacked",
      "Side",
      "Stacked",
      "Text",
      "Stacked",
      "Side",
      "Stacked",
    ][(index + Math.floor(index / 7)) % 7],
    spacing: index % 4 === 2 ? 3 : 0,
  };
}
export function contrast(a, b) {
  const luminance = (s) =>
    s
      .match(/\w\w/g)
      .map((c) => parseInt(c, 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
      .reduce((l, v, i) => l + v * [0.2126, 0.7152, 0.0722][i], 0.05);
  const ratio = luminance(a) / luminance(b);
  return Math.max(ratio, 1 / ratio);
}
export const samples = [
  "Onda",
  "juniper",
  "TERRA",
  "Signal",
  "Marlow",
  "Honey",
  "Atlas",
  "Kindred",
  "Kite",
  "Forma",
  "Kinetic",
  "Rosette",
].map((name, i) => ({
  ...example,
  name,
  slogan: "",
  icon: [1, 3, 2, 5, 4, 9, 6, 12, 11, 7, 8, 0][i],
  font: i % 6,
  layout: i % 3 ? "Stacked" : "Side",
  colors: colors(
    Object.values(palettes)[[1, 2, 3, 4, 5, 2, 0, 5, 1, 4, 3, 1][i]][i % 3],
  ),
}));

// Derive repeatable, editable radial forms from the brief. Only numeric parameters are stored.
export function motif(seedValue) {
  const n = 4 + (seedValue % 13);
  const radius = 5 + ((seedValue >>> 8) % 18);
  const sweep = (((seedValue >>> 16) % 21) - 10) / 10;
  const spread = (2 * Math.PI) / n;
  const rounded = (seedValue >>> 12) % 2;
  return Array.from({ length: n }, (_, i) => {
    const point = (r, angle) => {
      const a = (i + angle) * spread;
      return [50 + r * Math.sin(a), 50 - r * Math.cos(a)]
        .map((v) => v.toFixed(2))
        .join(" ");
    };
    const tip = point(48, sweep);
    const start = point(radius, 0);
    if (rounded)
      return (
        "M" +
        start +
        " Q" +
        point(49, sweep / 2 - 0.63) +
        " " +
        tip +
        " Q" +
        point(49, sweep / 2 + 0.63) +
        " " +
        start +
        "Z"
      );
    return (
      "M" +
      start +
      " L" +
      point(38, sweep * 0.7 - 0.37) +
      " L" +
      tip +
      " L" +
      point(37, sweep * 0.7 + 0.37) +
      "Z"
    );
  }).join(" ");
}
export function iconPath(d) {
  return d.motif == null ? symbols[d.icon][2] : motif(d.motif);
}
export function iconIdeas(prompt, style, batch) {
  const variants = Array.from({ length: 12 }, (_, i) => {
    const d = generate(
      { name: "Icon", slogan: "", keywords: prompt, style },
      batch * 12 + i,
    );
    return {
      ...d,
      layout: "Icon",
      motif: i % 3 === 0 ? null : seed(prompt + " #" + (12 * batch + i)),
    };
  });
  return variants;
}
