"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { IconButton } from "@/shared/ui/icon-button";

import { isCurrentPath, menuItems } from "../_lib/menu-items";

export function MobileMenu({ className }: { className?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <Collapsible.Root
      ref={rootRef}
      open={open}
      onOpenChange={setOpen}
      className={className}
    >
      <Collapsible.Trigger
        ref={triggerRef}
        render={<IconButton aria-label="메뉴" />}
      >
        {open ? <X /> : <Menu />}
      </Collapsible.Trigger>
      <Collapsible.Panel
        render={<nav aria-label="주요 메뉴" />}
        className="absolute inset-x-0 top-full h-(--collapsible-panel-height) overflow-hidden border-b border-neutral-subtle bg-layer-default shadow-md data-ending-style:h-0 data-starting-style:h-0 motion-safe:transition-[height] motion-safe:duration-slow dark:shadow-none"
      >
        <ul className="max-h-[calc(100dvh-var(--spacing-header))] overflow-y-auto px-2 pt-2 pb-3">
          {menuItems.map(({ href, label, matches }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={
                  isCurrentPath(pathname, href, matches) ? "page" : undefined
                }
                onClick={() => setOpen(false)}
                className="flex min-h-hit items-center rounded-md px-3 text-body text-neutral-muted transition-colors duration-fast hover:bg-neutral-weak hover:text-neutral aria-[current=page]:bg-neutral-weak aria-[current=page]:text-body-strong aria-[current=page]:text-neutral"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}
