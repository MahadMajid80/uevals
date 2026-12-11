import { routes, serviceKeys, type RouteKey } from "./site";

/** One-line descriptions for the desktop Services menu tiles. */
const MENU_LINES: Record<string, string> = {
  newPlans: "Valuer\u2019s Certificates and schedules for new strata plans and development lots.",
  subdivision: "Revised schedules when lots or common property in a scheme are subdivided.",
  community: "Community, precinct and neighbourhood plans under the CLDA 2021.",
  reallocation: "Correcting unfair entitlements in existing schemes under s\u00a0236 of the SSMA.",
};

export interface NavLink {
  key: RouteKey;
  href: string;
  label: string;
}
export interface NavGroup {
  id: string;
  label: string;
  /** The group's own overview page. */
  href: string;
  links: (NavLink & { note: string })[];
}
export type NavEntry = ({ type: "link" } & NavLink) | ({ type: "group" } & NavGroup);

const link = (key: RouteKey, label = routes[key].label): { type: "link" } & NavLink => ({ type: "link", key, href: routes[key].path, label });

export const mainNav: NavEntry[] = [
  link("home"),
  {
    type: "group",
    id: "services",
    label: "Services",
    href: routes.services.path,
    links: serviceKeys.map((k) => ({ key: k, href: routes[k].path, label: routes[k].label, note: MENU_LINES[k] })),
  },
  link("qualified", "Qualified Valuers"),
  link("guide", "Guide"),
  link("about"),
  link("testimonials"),
  link("contact"),
];

/** True when the path belongs to the entry (a group is active on any of its pages). */
export function isActive(entry: NavEntry, pathname: string): boolean {
  if (entry.type === "link") return entry.href === "/" ? pathname === "/" : pathname.startsWith(entry.href);
  return pathname.startsWith(entry.href) || entry.links.some((l) => pathname === l.href);
}
