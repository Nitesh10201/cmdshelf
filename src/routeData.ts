import {
  defineRouteMiddleware,
  type StarlightRouteData,
} from "@astrojs/starlight/route-data";

type Entry = StarlightRouteData["sidebar"][number];
type Link = Extract<Entry, { type: "link" }>;

const ORDER = ["index", "commands", "config", "troubleshooting", "notes"];
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

function collectLinks(entries: Entry[]): Link[] {
  return entries.flatMap((entry) =>
    entry.type === "link" ? [entry] : collectLinks(entry.entries),
  );
}

function rank(href: string, prefix: string): number {
  const name =
    href === prefix ? "index" : href.slice(prefix.length).replace(/\/$/, "");
  const position = ORDER.indexOf(name);
  return position === -1 ? ORDER.length : position;
}

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const tool = route.id.split("/")[0];
  const prefix = `${base}/${tool}/`;

  const links = collectLinks(route.sidebar)
    .filter((link) => link.href.startsWith(prefix))
    .sort((a, b) => rank(a.href, prefix) - rank(b.href, prefix));

  route.sidebar = links;

  const current = links.findIndex((link) => link.isCurrent);
  const data = route.entry.data;
  route.pagination = {
    prev: current > 0 && data.prev !== false ? links[current - 1] : undefined,
    next:
      current !== -1 && current < links.length - 1 && data.next !== false
        ? links[current + 1]
        : undefined,
  };
});
