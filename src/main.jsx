// Used by `npm run dev` only. The production build is static HTML (see scripts/prerender.mjs).
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")).render(<App path={window.location.pathname} />);
