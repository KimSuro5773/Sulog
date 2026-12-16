import type { Route } from "next";

export const menuItems: { href: Route; label: string; matches: string[] }[] = [
  { href: "/", label: "홈", matches: [] },
  { href: "/articles", label: "아티클", matches: ["/articles"] },
  { href: "/series", label: "시리즈", matches: ["/series"] },
  { href: "/tags", label: "태그", matches: ["/tags"] },
  { href: "/about", label: "소개", matches: ["/about"] },
];

export function isCurrentPath(
  pathname: string,
  href: string,
  matches: string[],
) {
  if (href === "/") {
    return pathname === "/";
  }

  return matches.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
}
