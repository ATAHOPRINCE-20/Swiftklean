import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./app/App.tsx";
import "./styles/index.css";

const root = document.getElementById("root")!;

// During SSG pre-rendering, the server fills the root with HTML.
// On the client, use hydrateRoot to attach React to that pre-rendered HTML
// without discarding it. Fall back to createRoot for first-time renders.
if (root.innerHTML.trim() && root.innerHTML.trim() !== "") {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}