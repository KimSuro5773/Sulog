import type { Route } from "next";
import Link from "next/link";

export type CategoryNavItem = {
  name: string;
  href: Route;
  current: boolean;
};

type CategoryNavProps = {
  categories: CategoryNavItem[];
  className?: string;
};

export function CategoryNav({ categories, className }: CategoryNavProps) {
  return (
    <nav aria-label="카테고리" className={className}>
      <ul className="flex scrollbar-none scroll-px-24 gap-6 overflow-x-auto">
        {categories.map(({ name, href, current }) => (
          <li key={name} className="flex">
            <Link
              href={href}
              aria-current={current ? "page" : undefined}
              className="relative inline-flex min-h-11 items-center text-label whitespace-nowrap text-neutral-subtle transition-colors duration-fast hover:text-neutral focus-visible:rounded-sm focus-visible:-outline-offset-2 aria-[current=page]:text-label-strong aria-[current=page]:text-neutral aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-0 aria-[current=page]:after:bottom-0 aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-brand-solid"
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
