import React, { useEffect, useState, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Layers,
  PenLine,
  Download,
  LayoutGrid,
  Columns3,
  X,
  ArrowLeft,
} from "lucide-react";
import {
  generate,
  colors,
  palettes,
  symbols,
  fonts,
  samples,
  iconIdeas,
} from "./model";
import { Logo } from "./logo";

export function Collection({ items, edit, heart, kits, openKit }) {
  return (
    <div className="grid">
      {items.map((item, i) => (
        <article key={i}>
          <button
            onClick={() => edit(item)}
            aria-label={`Edit ${item.name} ${i + 1}`}
          >
            <Logo d={item} />
          </button>
          {heart(item)}
          {kits && (
            <button className="kitlink" onClick={() => openKit(item)}>
              Brand kit
            </button>
          )}
        </article>
      ))}
    </div>
  );
}
function Variants({ d, close, ...props }) {
  const [tab, select] = useState("Color");
  const items =
    tab === "Color"
      ? Object.values(palettes)
          .flat()
          .map((v) => ({ ...d, colors: colors(v) }))
      : tab === "Font"
        ? fonts.map((_, font) => ({ ...d, font }))
        : symbols.map((_, icon) => ({
            ...d,
            icon,
            motif: null,
            layout: d.layout === "Text" ? "Stacked" : d.layout,
          }));
  return (
    <div className="content">
      <div className="bar">
        {["Color", "Icon", "Font"].map((name) => (
          <button
            key={name}
            aria-pressed={tab === name}
            onClick={() => select(name)}
          >
            {name} Variants
          </button>
        ))}
        <button aria-label="Close variants" onClick={close}>
          <X />
        </button>
      </div>
      <Collection items={items} {...props} />
    </div>
  );
}
export function Results({ brief, reset, openKit, ...props }) {
  const [grid, toggle] = useState(false);
  const [index, setIndex] = useState(
    () => Number(sessionStorage.getItem("position")) || 0,
  );
  const [count, more] = useState(Math.max(index + 3, 18));
  const [variant, set] = useState(null);
  const start = useRef(0);
  const d = generate(brief, index);
  function move(n) {
    const next = Math.max(index + n, 0);
    setIndex(next);
    sessionStorage.setItem("position", String(next));
    if (next >= count - 1) more(count + 12);
  }
  useEffect(() => {
    function onKey(e) {
      if (variant) {
        if (e.key === "Escape") set(null);
        return;
      }
      if (!grid && ["ArrowLeft", "ArrowRight"].includes(e.key))
        move(e.key === "ArrowLeft" ? -1 : 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  if (variant)
    return <Variants d={variant} close={() => set(null)} {...props} />;
  return (
    <div className={grid ? "content" : "results"}>
      <div className="toolbar">
        <button onClick={reset}>
          <ArrowLeft size={17} />
          Edit brief
        </button>
        <div className="switch">
          <button
            aria-label="Carousel View"
            aria-pressed={!grid}
            onClick={() => toggle(false)}
          >
            <Columns3 size={17} />
            Carousel
          </button>
          <button
            aria-label="Grid View"
            aria-pressed={grid}
            onClick={() => toggle(true)}
          >
            <LayoutGrid size={17} />
            {grid && "Grid"}
          </button>
        </div>
      </div>
      {grid ? (
        <>
          <Collection
            items={Array.from({ length: count }, (_, i) => generate(brief, i))}
            {...props}
          />
          <button className="primary more" onClick={() => more(count + 12)}>
            Generate more
          </button>
        </>
      ) : (
        <>
          <div
            className="track"
            onTouchStart={(e) => (start.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const delta = start.current - e.changedTouches[0].clientX;
              if (Math.abs(delta) > 50) move(Math.sign(delta));
            }}
          >
            {[-1, 0, 1].map((i) =>
              index + i < 0 ? (
                <div key="blank" />
              ) : (
                <button
                  key={index + i}
                  style={{ background: generate(brief, index + i).colors[0] }}
                  aria-label={i ? "Show adjacent logo" : "Edit selected logo"}
                  onClick={() => (i ? move(i) : props.edit(d))}
                >
                  <Logo d={generate(brief, index + i)} />
                </button>
              ),
            )}
          </div>
          <div className="bar actions">
            <button
              aria-label="Previous logo"
              disabled={!index}
              onClick={() => move(-1)}
            >
              <ChevronLeft />
            </button>
            <button className="mint" onClick={() => openKit(d, true)}>
              <Download />
              Download
            </button>
            <button onClick={() => props.edit(d)}>
              <PenLine />
              Edit
            </button>
            <button onClick={() => set(d)}>
              <Layers />
              Variants
            </button>
            {props.heart(d, true)}
            <button aria-label="Next logo" onClick={() => move(1)}>
              <ChevronRight />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
export function Templates(props) {
  const [search, query] = useState("");
  const [filter, set] = useState("All");
  const categories = ["Modern", "Natural", "Industrial", "Vintage", "Abstract"];
  const items = samples.filter(
    (d, i) =>
      (filter === "All" ||
        categories[[0, 1, 2, 0, 3, 3, 4, 1, 4, 2, 0, 1][i]] === filter) &&
      [d.name, ...symbols[d.icon].slice(0, 2)]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <div className="content">
      <h1>Logo templates</h1>
      <input
        aria-label="Search templates"
        placeholder="Search by keyword..."
        value={search}
        onChange={(e) => query(e.target.value)}
      />
      <div className="bar">
        {["All", ...categories].map((c) => (
          <button key={c} aria-pressed={c === filter} onClick={() => set(c)}>
            {c}
          </button>
        ))}
      </div>
      {items.length ? (
        <Collection items={items} {...props} />
      ) : (
        <p>No matching templates. Try a different keyword or category.</p>
      )}
    </div>
  );
}
export function SaveButton({ d, saved, save, label }) {
  const active = saved.some(
    (item) => JSON.stringify(item) === JSON.stringify(d),
  );
  return (
    <button
      className="heart"
      title={active ? "Remove from saved logos" : "Save"}
      aria-label={active ? "Remove from saved logos" : "Save"}
      aria-pressed={active}
      onClick={() =>
        save(
          active
            ? saved.filter((item) => JSON.stringify(item) !== JSON.stringify(d))
            : [d, ...saved],
        )
      }
    >
      <Heart fill={active ? "currentColor" : "none"} />
      {label && (active ? "Saved" : "Save")}
    </button>
  );
}

export function IconDesigner(props) {
  const [prompt, set] = useState("");
  const [style, select] = useState("Vibrant");
  const [batch, more] = useState(0);
  const [items, update] = useState([]);
  return (
    <div className="content">
      <h1>Icon designer</h1>
      <p>
        Start with a keyword to mix matching symbols and geometric patterns.
        Select an icon to refine it.
      </p>
      <div className="bar">
        {[
          "Mountain trails",
          "Coffee shop",
          "Flower garden",
          "Music studio",
        ].map((s) => (
          <button key={s} onClick={() => set(s)}>
            {s}
          </button>
        ))}
      </div>
      <form
        className="iconform"
        onSubmit={(e) => {
          e.preventDefault();
          update(iconIdeas(prompt, style, batch));
          more(batch + 1);
        }}
      >
        <input
          maxLength={120}
          aria-label="Icon prompt"
          placeholder="Describe your icon or business"
          value={prompt}
          onChange={(e) => set(e.target.value)}
        />
        <select
          aria-label="Color style"
          style={{ width: "auto" }}
          value={style}
          onChange={(e) => select(e.target.value)}
        >
          {Object.keys(palettes).map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button disabled={!prompt.trim()} className="primary">
          Generate
        </button>
      </form>
      <Collection items={items} {...props} />
    </div>
  );
}
