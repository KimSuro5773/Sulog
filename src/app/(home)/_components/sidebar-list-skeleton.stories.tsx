import preview from "#.storybook/preview";

import { SidebarListSkeleton } from "./sidebar-list-skeleton";

const meta = preview.meta({
  title: "Home/SidebarListSkeleton",
  component: SidebarListSkeleton,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="max-w-sidebar">
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story();
