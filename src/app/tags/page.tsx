import type { Metadata } from "next";

import { TagListScreen } from "./_components/tag-list-screen";

export const metadata: Metadata = {
  title: "태그",
};

export default function TagsPage() {
  return <TagListScreen tags={[]} />;
}
