import type { CategoryNavItem } from "@/features/post/components/category-nav";

export const sampleCategories: CategoryNavItem[] = [
  { name: "전체", href: "/articles", current: true },
  { name: "프론트엔드", href: "/articles", current: false },
  { name: "백엔드", href: "/articles", current: false },
  { name: "인프라", href: "/articles", current: false },
  { name: "회고", href: "/articles", current: false },
];
