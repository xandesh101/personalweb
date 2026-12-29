import { renderToStaticMarkup } from "react-dom/server";
import App from "./App";
import { projects, site } from "./content";

export const pages = [
  { path: "/", title: site.title, description: site.description },
  ...projects.map((p) => ({
    path: `/work/${p.slug}/`,
    title: `${p.name}, by Sandesh KC`,
    description: p.outcome,
  })),
  { path: "/404", title: "Page not found", description: site.description },
];

export const siteUrl = site.url;
export const render = (path) => renderToStaticMarkup(<App path={path} />);
