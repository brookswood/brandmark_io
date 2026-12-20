import React, { memo, useRef, useState } from "react";
import { artwork } from "./art";

// Pointer deltas must be converted out of screen pixels before the same
// placement can be used by SVG, canvas and PDF renderers.
export const Logo = memo(function Logo({ d, onMove, snap }) {
  const active = useRef(null);
  const [preview, set] = useState(null);
  const { background, width, height, parts } = artwork(
    preview ? { ...d, offsets: preview } : d,
  );
  function point(e) {
    return new DOMPoint(e.clientX, e.clientY).matrixTransform(
      e.currentTarget.getScreenCTM().inverse(),
    );
  }
  function start(e) {
    if (!onMove || !e.target.dataset.layer || !e.isPrimary) return;
    const layer = e.target.dataset.layer;
    active.current = {
      layer,
      start: point(e),
      offset: d.offsets?.[layer] || [0, 0],
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function drag(e) {
    if (!active.current || !e.isPrimary) return;
    const { layer, start, offset } = active.current;
    const now = point(e);
    const step = snap ? 8 : 1;
    const quantize = (v, limit) =>
      Math.min(limit, Math.max(-limit, Math.round(v / step) * step));
    const position = [
      quantize(offset[0] + now.x - start.x, width / 2),
      quantize(offset[1] + now.y - start.y, height / 2),
    ];
    const offsets = { ...d.offsets, [layer]: position };
    if (e.type === "pointermove") set(offsets);
    else {
      active.current = null;
      set(null);
      if (e.type === "pointerup" && position.some((v, i) => v !== offset[i]))
        onMove({ offsets });
    }
  }
  return (
    <svg
      className={"art" + (onMove ? " movable" : "")}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={d.name + " logo"}
      style={{ background }}
      onPointerDown={start}
      onPointerMove={drag}
      onPointerUp={drag}
      onPointerCancel={drag}
    >
      {parts.map(({ layer, x, y, scale, path, fill }, i) => (
        <path
          key={i}
          data-layer={layer}
          d={path}
          fill={fill}
          transform={`translate(${x} ${y}) scale(${scale})`}
        />
      ))}
    </svg>
  );
});
