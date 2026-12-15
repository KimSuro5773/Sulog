import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "태그",
};

export default function TagsPage() {
  return (
    <div className="mx-auto max-w-list px-gutter">
      <h1>태그</h1>
    </div>
  );
}
