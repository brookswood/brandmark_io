import React, { useState } from "react";
import { Undo2, Redo2, Download, ArrowLeft, Shuffle } from "lucide-react";
import { symbols, palettes, colors, fonts, contrast, example } from "./model";
import { Logo } from "./logo";
import { download, supported } from "./art";

export function Exports({ d }) {
  const [clear, set] = useState(false);
  const [message, report] = useState("");
  const [size, resize] = useState(2400);
  async function get(type) {
    try {
      report("Preparing file…");
      await download(d, type, clear, size);
      report("Your file is ready.");
    } catch {
      report("Unable to generate file. Please retry.");
    }
  }
  return (
    <div className="exports">
      <label>
        <input
          type="checkbox"
          checked={clear}
          onChange={(e) => set(e.target.checked)}
        />{" "}
        Transparent background
      </label>
      <label>
        PNG width
        <select value={size} onChange={(e) => resize(+e.target.value)}>
          {[64, 256, 512, 1024, 2400, 4000].map((n) => (
            <option key={n} value={n}>
              {n} px
            </option>
          ))}
        </select>
      </label>
      <div className="bar">
        {["svg", "png", "pdf"].map((type) => (
          <button key={type} className="primary" onClick={() => get(type)}>
            <Download size={16} />
            {type.toUpperCase()}
          </button>
        ))}
      </div>
      <small role="status">{message}</small>
    </div>
  );
}
export function Editor({ initial, heart, openKit, edit, iconOnly = false }) {
  const [history, update] = useState([initial]);
  const [snap, toggle] = useState(true);
  const [pos, seek] = useState(0);
  const [search, filter] = useState("");
  const d = history[pos];
  const valid = (iconOnly || d.name.trim()) && supported(d);
  function change(patch) {
    const next = { ...d, ...patch };
    update([...history.slice(Math.max(0, pos - 59), pos + 1), next]);
    seek(Math.min(60, pos + 1));
  }
  function slider(label, key, min, max) {
    return (
      <label>
        {label}
        <input
          type="range"
          min={min}
          max={max}
          value={d[key]}
          onChange={(e) => change({ [key]: Number(e.target.value) })}
        />
      </label>
    );
  }
  return (
    <div className="editor">
      <div className="bar top">
        <a href={sessionStorage.getItem("brief") ? "/results" : "/generate"}>
          <ArrowLeft />
          Generator
        </a>
        <button disabled={!pos} onClick={() => seek(pos - 1)} aria-label="Undo">
          <Undo2 />
        </button>
        <button
          disabled={pos === history.length - 1}
          onClick={() => seek(pos + 1)}
          aria-label="Redo"
        >
          <Redo2 />
        </button>
        {valid && heart(d, true)}
        <button
          className="primary"
          disabled={!valid}
          onClick={() => openKit(d)}
        >
          <Download />
          Brand kit
        </button>
      </div>
      <section className="canvas">
        <Logo d={d} onMove={change} snap={snap} />
        <div className="position">
          <span>Drag elements to move</span>
          <label>
            <input
              type="checkbox"
              checked={snap}
              onChange={(e) => toggle(e.target.checked)}
            />{" "}
            Snap
          </label>
          <button
            disabled={!d.offsets}
            onClick={() => change({ offsets: undefined })}
          >
            Reset position
          </button>
        </div>
      </section>
      <aside className="controls">
        {iconOnly && (
          <button
            className="primary"
            onClick={() =>
              edit({ ...d, layout: "Stacked", name: "Your brand", slogan: "" })
            }
          >
            Use in logo
          </button>
        )}
        <h2>{iconOnly ? "Icon designer" : "Quick edit"}</h2>
        {!iconOnly && (
          <>
            <label>
              Title
              <input
                maxLength={40}
                value={d.name}
                onChange={(e) => change({ name: e.target.value })}
              />
            </label>
            <label>
              Slogan
              <input
                maxLength={80}
                value={d.slogan}
                onChange={(e) => change({ slogan: e.target.value })}
              />
            </label>
            {!valid && (
              <p role="alert">
                Enter a name and use Latin letters and supported symbols.
              </p>
            )}
            <label>
              Font
              <select
                value={d.font}
                onChange={(e) => change({ font: +e.target.value })}
              >
                {fonts.map((f, i) => (
                  <option key={f} value={i}>
                    {f}
                  </option>
                ))}
              </select>
            </label>
            {slider("Size", "size", 50, 125)}
            {slider("Spacing", "spacing", 0, 20)}
            <div className="bar">
              {["Stacked", "Side", "Text"].map((layout) => (
                <button
                  key={layout}
                  aria-pressed={d.layout === layout}
                  onClick={() => change({ layout, offsets: undefined })}
                >
                  {layout}
                </button>
              ))}
            </div>
          </>
        )}
        <h3>Colors</h3>
        {["Background", "Text color", "Icon color"].map(
          (label, i) =>
            (i !== 1 || !iconOnly) && (
              <label key={label}>
                {label}
                <span>{d.colors[i]}</span>
                <input
                  type="color"
                  value={d.colors[i]}
                  onChange={(e) =>
                    change({
                      colors: d.colors.map((v, j) =>
                        i === j ? e.target.value : v,
                      ),
                    })
                  }
                />
              </label>
            ),
        )}
        <div className="swatches">
          {Object.values(palettes)
            .flat()
            .map((v, i) => (
              <button
                key={i}
                aria-label={"Palette " + (i + 1)}
                onClick={() => change({ colors: colors(v) })}
              >
                {colors(v).map((background, j) => (
                  <i key={j} style={{ background }} />
                ))}
              </button>
            ))}
        </div>
        {contrast(d.colors[0], d.colors[iconOnly ? 2 : 1]) < 3 && (
          <p>Low contrast on this background.</p>
        )}
        {d.layout !== "Text" && (
          <>
            <h3>Icon</h3>
            {slider("Icon size", "scale", 50, 138)}
            <input
              placeholder="Search icons"
              aria-label="Search icons"
              value={search}
              onChange={(e) => filter(e.target.value)}
            />
            <div className="icons">
              {symbols.map(
                ([name, tags, path], icon) =>
                  (name + " " + tags)
                    .toLowerCase()
                    .includes(search.toLowerCase()) && (
                    <button
                      title={name}
                      aria-label={name}
                      key={name}
                      aria-pressed={icon === d.icon && d.motif == null}
                      onClick={() => change({ icon, motif: null })}
                    >
                      <svg viewBox="0 0 100 100">
                        <path fill="currentColor" d={path} />
                      </svg>
                    </button>
                  ),
              )}
            </div>
          </>
        )}
        {valid && (
          <>
            <h3>Download</h3>
            <Exports d={d} />
          </>
        )}
      </aside>
    </div>
  );
}
export function Tools({ edit }) {
  const [i, next] = useState(0);
  const [bg, background] = useState("#5621cd");
  const [fg, foreground] = useState("#ffffff");
  const d = { ...example, font: i % fonts.length, colors: [bg, fg, fg] };
  return (
    <div className="content">
      <h1>Design tools</h1>
      <div className="kitbody">
        <Logo d={d} />
        <div>
          <h2>Palette & contrast</h2>
          <label>
            Background
            <input
              type="color"
              value={bg}
              onChange={(e) => background(e.target.value)}
            />
          </label>
          <label>
            Foreground
            <input
              type="color"
              value={fg}
              onChange={(e) => foreground(e.target.value)}
            />
          </label>
          <p>Contrast ratio {contrast(bg, fg).toFixed(2)} to 1</p>
          <h2>Font pairing</h2>
          <p>{fonts[d.font]} + Inter</p>
          <div className="bar">
            <button onClick={() => next(i + 1)}>
              <Shuffle />
              Next font
            </button>
            <button className="primary" onClick={() => edit(d)}>
              Use design
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
