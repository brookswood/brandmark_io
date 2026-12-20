import React, { useState } from "react";
import {
  Box,
  Boxes,
  Lightbulb,
  Check,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { samples } from "./model";
import { Logo } from "./logo";

export function Header() {
  const [open, set] = useState(false);
  return (
    <header className="wrap">
      <a href="/" className="wordmark">
        <span>BRAND</span>PRESS
      </a>
      <button className="menu" aria-label="Menu" onClick={() => set(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "open" : ""}>
        <a href="/pricing">Pricing</a>
        <a href="/support">Support</a>
        <a className="pill" href="/saved">
          My logos
        </a>
        <a href="/tools">Tools</a>
      </nav>
    </header>
  );
}
function Footer() {
  return (
    <footer>
      <div className="wrap">
        <a href="/generate">Create your logo</a>
        <a href="/support">Support</a>
        <a href="/tools">Design tools</a>
        <a href="/saved">My logos</a>
      </div>
      <small>
        Brandpress is an independent reconstruction. It has no affiliation with
        Brandmark.
      </small>
    </footer>
  );
}
const stories = [
  [
    "Bright color and a sound wave give Onda a mark that works on a podcast cover or a pair of headphones.",
    "Audio studio",
    "Sound waves",
  ],
  [
    "A single leaf and a soft serif bring the garden inside, from the front door to the smallest plant tag.",
    "Plant shop",
    "Organic forms",
  ],
  [
    "An angular peak and bold letters keep Terra easy to spot on trail signs and backpack patches.",
    "Outdoor gear",
    "Mountain peaks",
  ],
];
function Showcase({ edit }) {
  const [i, set] = useState(0);
  const [body, industry, concept] = stories[i];
  const d = samples[i];
  return (
    <div className="showcase">
      <div className="wrap">
        <img
          className="portrait"
          src="/hero.png"
          alt="A designer trying a virtual reality headset"
          width="520"
          height="520"
        />
        <div className="story" aria-live="polite">
          <p>{body}</p>
          <button onClick={() => edit(d)} title="Edit this design">
            <Logo d={{ ...d, layout: "Icon" }} />
            <span>
              <b>{d.name}</b>
              <br />
              {industry} · {concept}
            </span>
          </button>
          <div className="arrows">
            <button
              aria-label="Previous example"
              onClick={() => set((i + 2) % 3)}
            >
              <ChevronLeft />
            </button>
            <button aria-label="Next example" onClick={() => set((i + 1) % 3)}>
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
function Home({ edit }) {
  return (
    <>
      <section className="hero">
        <Header />
        <div className="wrap intro">
          <h1>
            Create a unique, professional
            <br className="desktop" /> logo for your business
          </h1>
          <p>
            Build your brand with custom logos, business cards, social media
            graphics and more
          </p>
          <a className="cta" href="/generate">
            Create my logo
          </a>
        </div>
      </section>
      <Showcase edit={edit} />
      <section className="wrap feature">
        <div className="stationery">
          <Logo d={samples[1]} />
          <Logo
            d={{
              ...samples[1],
              layout: "Icon",
              colors: ["#244932", "#ffffff", "#e6ead7"],
            }}
          />
        </div>
        <div>
          <h2>From a logo to a complete look</h2>
          <p>
            Try your design on a business card, see how it fits a profile
            picture and take your colors and type with you.
          </p>
          <a href="/brandkit/demo" className="cta">
            See example assets
          </a>
        </div>
      </section>
      <section className="gallery">
        <h2>Find a starting point</h2>
        <p>Pick a design to change its name, symbol, type and colors.</p>
        <div className="grid wrap">
          {samples.map((d) => (
            <button key={d.name} onClick={() => edit(d)}>
              <Logo d={d} />
            </button>
          ))}
        </div>
      </section>
      <section className="last">
        <h2>Make it yours</h2>
        <p>Download SVG, PNG and PDF files for free. No account required.</p>
        <a href="/generate" className="cta">
          Create my logo
        </a>
      </section>
    </>
  );
}
function Pricing() {
  return (
    <div className="pricing">
      <h2>
        Buy it for life
        <br />
        <span>One simple price</span>
      </h2>
      <div className="plans wrap">
        {[
          ["Basic", 35, Box, ["PNG and vector files"]],
          [
            "Designer",
            95,
            Boxes,
            [
              "Source files",
              "Revisions",
              "Brand guide",
              "Web pages",
              "Business cards",
              "Social graphics",
              "Presentations",
            ],
          ],
          [
            "Enterprise",
            195,
            Lightbulb,
            ["Designer features", "Custom concepts", "Downloadable fonts"],
          ],
        ].map(([name, cost, Icon, features]) => (
          <section key={name}>
            <Icon />
            <h3>{name}</h3>
            <strong>
              <sup>$</sup>
              {cost}
            </strong>
            one-time
            <ul>
              {features.map((f) => (
                <li key={f}>
                  <Check size={17} />
                  {f}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p>
        Reference pricing from Brandmark’s public page. Brandpress is free and
        has no checkout.
      </p>
      <a href="/generate" className="cta">
        Start for free
      </a>
    </div>
  );
}
function Help() {
  return (
    <div className="help wrap">
      <h1>Support</h1>
      <h3>How do I create a logo?</h3>
      <p>
        Enter your name, add keywords like “coffee” or “nature” and select a
        color style. Click a design to edit it. Use the heart to keep a copy in
        My logos.
      </p>
      <h3>Where are my designs stored?</h3>
      <p>
        This browser stores your designs locally. Clearing site data removes
        them. Export important logos before switching browsers.
      </p>
      <h3>Which file should I use?</h3>
      <p>
        Use PNG for social posts, SVG for scalable graphics or PDF for print.
        Turn on transparency to remove the background.
      </p>
      <h3>How does generation work?</h3>
      <p>
        Brandpress matches English keywords to a set of symbols and combines
        them with fonts and palettes. The same inputs give the same suggestions.
        Designs may be similar to other marks.
      </p>
      <a href="/generate" className="cta">
        Create my logo
      </a>
    </div>
  );
}
export function Site({ page, edit }) {
  return (
    <div className="site">
      {page === "/" ? (
        <Home edit={edit} />
      ) : (
        <>
          <Header />
          {page === "/pricing" ? <Pricing /> : <Help />}
        </>
      )}
      <Footer />
    </div>
  );
}
