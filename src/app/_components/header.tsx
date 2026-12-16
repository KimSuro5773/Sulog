import Link from "next/link";

import { HeaderSearch } from "@/features/search/components/header-search";
import { ThemeToggle } from "@/shared/ui/theme-toggle";

import { MobileMenu } from "./mobile-menu";
import { Navigation } from "./navigation";
import { SulogMark } from "./sulog-mark";

export function Header() {
  return (
    <header className="sticky top-0 z-header bg-layer-default-alpha">
      <div className="mx-auto grid max-w-list grid-cols-[1fr_auto] items-center px-gutter tablet:grid-cols-[auto_1fr_auto] tablet:gap-x-7.5">
        <Link
          href="/"
          className="flex items-center gap-2 justify-self-start text-logo text-neutral"
        >
          <SulogMark className="size-6 text-brand" />
          Sulog
        </Link>
        <Navigation className="hidden h-header tablet:block" />
        <div className="flex h-header items-center gap-1">
          <ThemeToggle />
          <HeaderSearch />
          <MobileMenu className="tablet:hidden" />
        </div>
      </div>
    </header>
  );
}
