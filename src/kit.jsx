import React, { useState } from "react";
import {
  Settings,
  Image,
  BookOpen,
  Globe,
  CircleUser,
  Box,
  CreditCard,
  Square,
  GalleryHorizontal,
  Presentation,
  Film,
  QrCode,
  Receipt,
  Type,
} from "lucide-react";
import { Logo } from "./logo";
import { Exports } from "./editor";
import { fonts } from "./model";
import {
  versions,
  bundle,
  layout,
  sizes,
  source,
  saveFile,
  website,
  qr,
  animate,
  raster,
} from "./assets";
import { fontUrls } from "./art";

const sections = [
  ["Settings", Settings, "Change the logo, type and colors", "#131b2f"],
  ["Logo files", Image, "Export for web and print", "#7896f6"],
  ["Brand guide", BookOpen, "Typography and color values", "#ee60b2"],
  ["Websites", Globe, "Create a standalone landing page", "#8658ef"],
  ["Profile icons", CircleUser, "Square avatars and favicons", "#1ab1d5"],
  ["Mockups", Box, "Preview on a phone", "#2ac78c"],
  ["Business cards", CreditCard, "Design a contact card", "#7896f6"],
  ["Facebook covers", GalleryHorizontal, "Make a wide banner", "#1ab1d5"],
  ["Instagram posts", Square, "Design a square post", "#e59927"],
  [
    "Instagram stories",
    GalleryHorizontal,
    "Create a vertical story",
    "#e59927",
  ],
  ["Presentations", Presentation, "Make a slide", "#ac64f3"],
  ["Animations", Film, "Export animated SVGs", "#f17a37"],
  ["QR code", QrCode, "Encode a link or message", "#30c893"],
  ["Invoices", Receipt, "Prepare a single-item invoice", "#f17a37"],
  ["Design tool", Settings, "Position the icon and text", "#4e61ab"],
  ["Download fonts", Type, "Get the web fonts and licenses", "#7988a6"],
];
function Tabs({ options, value, set }) {
  return (
    <div className="bar">
      {options.map((o) => (
        <button key={o} onClick={() => set(o)} aria-pressed={value === o}>
          {o}
        </button>
      ))}
    </div>
  );
}
function Files({ d, icons }) {
  const [key, choose] = useState("Regular");
  const options = versions(icons ? { ...d, layout: "Icon" } : d);
  return (
    <>
      <Tabs options={Object.keys(options)} value={key} set={choose} />
      <div className="kitbody">
        <div className="display">
          <Logo d={options[key]} />
        </div>
        <div>
          <h2>{key}</h2>
          <Exports d={options[key]} />
          <button className="primary" onClick={() => bundle(d)}>
            Download vector kit (.zip)
          </button>
        </div>
      </div>
    </>
  );
}
function Asset({ kind, d }) {
  const key = JSON.stringify([d, kind]);
  const [status, report] = useState("");
  const [theme, select] = useState("Minimal");
  const [motion, setMotion] = useState("Loop");
  const [value, encode] = useState("");
  const [form, change] = useState(() => {
    const defaults = {
      title:
        kind === "Business cards"
          ? "Alex Rivera"
          : kind === "Invoices"
            ? "Invoice #001"
            : d.name,
      detail:
        kind === "Business cards"
          ? "Founder"
          : kind === "Invoices"
            ? "Bill to"
            : d.slogan || "Coming soon",
      contact: "hello@example.com",
      item: "Design services",
      amount: "$100.00",
    };
    try {
      return JSON.parse(localStorage.getItem(key)) || defaults;
    } catch {
      return defaults;
    }
  });
  const isQR = kind === "QR code",
    animated = kind === "Animations";
  const svg = isQR
    ? qr(d, value)
    : animated
      ? animate(d, motion)
      : layout(d, kind, form, theme);
  function field(k, label) {
    return (
      <label>
        {label}
        <input
          maxLength={k === "amount" ? 12 : 48}
          value={form[k]}
          onChange={(e) => {
            report("");
            change({ ...form, [k]: e.target.value });
          }}
        />
      </label>
    );
  }
  return (
    <>
      <div className="kitbody">
        <div className="asset">
          {svg ? (
            <img alt={kind + " preview"} src={source(svg)} />
          ) : (
            <p>Enter text or a URL to see your QR code.</p>
          )}
        </div>
        <div>
          {isQR ? (
            <label>
              QR code data
              <input
                maxLength={250}
                placeholder="Text or URL"
                value={value}
                onChange={(e) => encode(e.target.value)}
              />
            </label>
          ) : animated ? (
            <Tabs
              options={["Loop", "Slide in", "Fade in", "Fade out"]}
              value={motion}
              set={setMotion}
            />
          ) : (
            <>
              <Tabs
                options={
                  kind === "Mockups" || kind === "Websites"
                    ? ["Minimal", "Inverse"]
                    : ["Minimal", "Inverse", "Bold"]
                }
                value={theme}
                set={select}
              />
              {kind !== "Mockups" && (
                <>
                  {field(
                    "title",
                    kind === "Business cards" ? "Name" : "Heading",
                  )}
                  {field(
                    "detail",
                    kind === "Invoices" ? "Bill to" : "Subtitle",
                  )}
                  {field("contact", "Contact")}
                  {kind === "Invoices" && (
                    <>
                      {field("item", "Service")}
                      {field("amount", "Amount")}
                    </>
                  )}
                  <button
                    className="primary"
                    onClick={() => {
                      try {
                        localStorage.setItem(key, JSON.stringify(form));
                        report("Details saved in this browser.");
                      } catch {
                        report("Unable to save locally.");
                      }
                    }}
                  >
                    Save details
                  </button>
                </>
              )}
            </>
          )}
          <div className="bar">
            {svg && (
              <button
                onClick={() => saveFile(svg, "image/svg+xml", kind + ".svg")}
              >
                {animated ? "Animated SVG" : "SVG"}
              </button>
            )}
            {svg && !animated && (
              <button
                onClick={() =>
                  raster(svg).catch(() => report("PNG unavailable. Try SVG."))
                }
              >
                PNG
              </button>
            )}
            {kind === "Websites" && (
              <button
                onClick={() =>
                  saveFile(
                    website(
                      theme === "Inverse" ? versions(d).Inverse : d,
                      form,
                    ),
                    "text/html",
                    "index.html",
                  )
                }
              >
                HTML
              </button>
            )}
            {sizes[kind] && (
              <button onClick={() => window.print()}>Print / PDF</button>
            )}
          </div>
          {sizes[kind] && <p>{sizes[kind].join(" × ")} px</p>}
          <small role="status">{status}</small>
        </div>
      </div>
    </>
  );
}
export function Kit({ d, edit, heart }) {
  const [tab, show] = useState(
    location.search === "?files" ? "Logo files" : "Overview",
  );
  function choose(t) {
    if (t === "Design tool") return edit(d);
    show(t);
    window.scrollTo(0, 0);
  }
  return (
    <div className="kit">
      <aside className="kitnav">
        <button onClick={() => choose("Overview")}>
          <Box size={19} />
          {d.name}
        </button>
        {sections.map(([name, Icon]) => (
          <button
            className={tab === name ? "selected" : ""}
            key={name}
            onClick={() => choose(name)}
          >
            <Icon size={17} />
            {name}
          </button>
        ))}
      </aside>
      <div className="workspace">
        {tab === "Overview" ? (
          <div className="dashboard">
            {sections.map(([name, Icon, info, background]) => (
              <button
                key={name}
                style={{ background }}
                onClick={() => choose(name)}
              >
                <Icon size={23} />
                <b>{name}</b>
                <p>{info}</p>
              </button>
            ))}
          </div>
        ) : (
          <>
            <div className="toolbar">
              <h1>{tab}</h1>
              <button onClick={() => choose("Overview")}>All tools</button>
            </div>
            {["Logo files", "Profile icons"].includes(tab) && (
              <Files d={d} icons={tab === "Profile icons"} />
            )}
            {["Settings", "Brand guide", "Download fonts"].includes(tab) && (
              <div className="kitbody">
                <Logo d={d} />
                <div>
                  <h2>{fonts[d.font]}</h2>
                  <p>Title font · Inter for the slogan</p>
                  {d.colors.map((color, i) => (
                    <p key={i}>
                      <i style={{ background: color }} />
                      {["Background", "Title", "Icon"][i]} · {color}
                    </p>
                  ))}
                  <div className="bar">
                    {tab === "Download fonts" ? (
                      [d.font, 6].map((i) => (
                        <a
                          className="primary"
                          key={i}
                          href={fontUrls[i]}
                          download
                        >
                          {fonts[i] || "Inter"} WOFF
                        </a>
                      ))
                    ) : (
                      <>
                        <button onClick={() => edit(d)}>Edit logo</button>
                        {heart(d, true)}
                      </>
                    )}
                    {tab === "Download fonts" && (
                      <a href="/font-licenses.txt" download>
                        Licenses
                      </a>
                    )}
                    {tab === "Brand guide" && (
                      <button
                        className="primary"
                        onClick={() => window.print()}
                      >
                        Print guide
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
            {(sizes[tab] || tab === "QR code" || tab === "Animations") && (
              <Asset kind={tab} key={tab} d={d} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
