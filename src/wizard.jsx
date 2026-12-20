import React, { useState } from "react";
import { ChevronRight, ArrowLeft, Check } from "lucide-react";
import { palettes, colors, example } from "./model";
import { supported } from "./art";

const steps = [
  ["Brand Name", "Choose a short name people can remember and find online."],
  ["Keywords", "Enter a few nouns that describe your brand."],
  ["Color Style", "Choose a palette for your logos."],
];
export function Wizard({ initial, onCreate }) {
  const [step, advance] = useState(0);
  const [fields, set] = useState(
    initial || { name: "", slogan: "", keywords: "", style: "" },
  );
  const change = (k, v) => set({ ...fields, [k]: v });
  const valid = supported({ ...example, ...fields });
  const disabled = [
    !fields.name.trim() || !valid,
    !fields.keywords.trim(),
    !fields.style,
  ][step];
  const field = (k, label, focus = false) => (
    <input
      key={k}
      autoFocus={focus}
      value={fields[k]}
      placeholder={label}
      aria-label={label}
      maxLength={k === "name" ? 40 : 80}
      onChange={(e) => change(k, e.target.value)}
    />
  );
  function submit(e) {
    e.preventDefault();
    if (disabled) return;
    if (step === 2) onCreate(fields);
    else advance(step + 1);
  }
  return (
    <div className="center">
      <form className="wizard" onSubmit={submit}>
        <div className="prompt" key={step}>
          <div>
            <h1>{steps[step][0]}</h1>
            <p>{steps[step][1]}</p>
            {step > 0 && (
              <button type="button" onClick={() => advance(step - 1)}>
                <ArrowLeft size={17} />
                Back
              </button>
            )}
          </div>
        </div>
        <div className="fields">
          {step === 0 && (
            <>
              {field("name", "Brand name", true)}
              {field("slogan", "Slogan (Optional)")}
              {!valid && (
                <small role="alert">
                  Use Latin letters and standard punctuation for both lines.
                </small>
              )}
            </>
          )}
          {step === 1 && field("keywords", "Keywords", true)}
          {step === 2 && (
            <div className="styles">
              {Object.entries(palettes).map(([name, opts]) => (
                <button
                  type="button"
                  key={name}
                  aria-pressed={fields.style === name}
                  onClick={() => change("style", name)}
                >
                  <div>
                    {opts
                      .slice(0, 3)
                      .flatMap(colors)
                      .map((color, i) => (
                        <span key={i} style={{ background: color }} />
                      ))}
                  </div>
                  {name}
                  {fields.style === name && <Check size={16} />}
                </button>
              ))}
            </div>
          )}
        </div>
        <button
          className="next"
          aria-label={step === 2 ? "Create logos" : "Next"}
          disabled={disabled}
        >
          <span>{step === 2 ? "Create logos" : "Next"}</span>
          <ChevronRight strokeWidth={1.4} size={64} />
        </button>
      </form>
    </div>
  );
}
