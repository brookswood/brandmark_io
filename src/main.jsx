import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Home,
  LayoutGrid,
  SquareMousePointer,
  Sparkles,
  GalleryVerticalEnd,
  Heart,
  CircleHelp,
  Palette,
} from "lucide-react";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/montserrat/latin-800.css";
import "./style.css";
import "./responsive.css";
import { Site } from "./home";
import { Wizard } from "./wizard";
import {
  IconDesigner,
  Results,
  Collection,
  Templates,
  SaveButton,
} from "./results";
import { Editor, Tools } from "./editor";
import { Kit } from "./kit";
import { example } from "./model";

const route = location.pathname.replace(/\/+$/, "") || "/";
const destinations = [
  ["/", Home, "Home"],
  ["/generate", LayoutGrid, "Generate logos"],
  ["/design", SquareMousePointer, "New logo"],
  ["/create-icon", Sparkles, "Icon designer"],
  ["/templates", GalleryVerticalEnd, "Logo templates"],
  ["/saved", Heart, "My logos"],
  ["/tools", Palette, "Design tools"],
];
function Sidebar() {
  return (
    <>
      <nav className="rail">
        {destinations.map(([url, Icon, name]) => (
          <a
            key={url}
            aria-label={name}
            href={url}
            className={
              route === url || (route === "/results" && url === "/generate")
                ? "current"
                : ""
            }
          >
            <Icon size={19} />
            <span>{name}</span>
          </a>
        ))}
      </nav>
      <a className="support" href="/support" aria-label="Support">
        <CircleHelp />
      </a>
    </>
  );
}
function read(key, fallback, store = sessionStorage) {
  try {
    return JSON.parse(store.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}
function go(url, data) {
  sessionStorage.setItem("design", JSON.stringify(data));
  location.assign(url);
}
function App() {
  const [saved, save] = useState(() => read("brandpress.1", [], localStorage));
  const [warning, warn] = useState("");
  const edit = (d) => go("/design/edit", d);
  const openKit = (d, files = false) =>
    go(files ? "/brandkit?files" : "/brandkit", d);
  const heart = (d, label = false) => (
    <SaveButton
      {...{ d, label, saved }}
      save={(items) => {
        save(items);
        try {
          localStorage.setItem("brandpress.1", JSON.stringify(items));
        } catch {
          warn(
            "Browser storage unavailable. Download your design before leaving.",
          );
        }
      }}
    />
  );
  const props = { edit, heart, openKit };
  const brief = read("brief", null);
  function create(input) {
    sessionStorage.setItem("brief", JSON.stringify(input));
    sessionStorage.setItem("position", "0");
    location.assign("/results");
  }
  const design = read("design", example);
  if (["/", "/pricing", "/support"].includes(route))
    return <Site page={route} edit={edit} />;
  function screen() {
    switch (route) {
      case "/generate":
        return (
          <Wizard
            initial={location.search === "?edit" ? brief : null}
            onCreate={create}
          />
        );
      case "/results":
        return brief ? (
          <Results
            {...props}
            brief={brief}
            reset={() => location.assign("/generate?edit")}
          />
        ) : (
          <Wizard onCreate={create} />
        );
      case "/create-icon":
        return <IconDesigner {...props} />;
      case "/design":
        return (
          <Editor
            {...props}
            initial={{ ...example, name: "Your brand", slogan: "" }}
          />
        );
      case "/design/edit":
        return (
          <Editor
            {...props}
            initial={design}
            iconOnly={design.layout === "Icon"}
          />
        );
      case "/brandkit/demo":
        return <Kit d={example} {...props} />;
      case "/brandkit":
        return <Kit d={design} {...props} />;
      case "/templates":
        return <Templates {...props} />;
      case "/tools":
        return <Tools edit={edit} />;
      case "/saved":
        return (
          <div className="content">
            <h1>My logos</h1>
            <p>
              Stored in this browser. Select a design to edit or download it.
            </p>
            {saved.length ? (
              <Collection items={saved} {...props} kits />
            ) : (
              <a href="/generate" className="primary">
                Create a logo
              </a>
            )}
          </div>
        );
      default:
        return (
          <div className="content">
            <h1>Page unavailable</h1>
            <a href="/">Go home</a>
          </div>
        );
    }
  }
  return (
    <main>
      <Sidebar />
      {warning && <p role="alert">{warning}</p>}
      {screen()}
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
