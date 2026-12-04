import type { Route } from "next";
import Link from "next/link";

import { chipVariants } from "@/shared/ui/chip";

export type TagListItem = {
  name: string;
  href: Route;
  current: boolean;
};

type TagListProps = {
  tags: TagListItem[];
};

export function TagList({ tags }: TagListProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map(({ name, href, current }) => (
        <li key={name} className="flex">
          <Link
            href={href}
            aria-current={current ? "page" : undefined}
            className={chipVariants({ selected: current })}
          >
            {name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
