import preview from "#.storybook/preview";
import { ThemeProvider } from "@/shared/provider/theme-provider";

import { ThemeToggle } from "./theme-toggle";

const meta = preview.meta({
  title: "Components/ThemeToggle",
  component: ThemeToggle,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <ThemeProvider>
        <Story />
      </ThemeProvider>
    ),
  ],
});

export const Default = meta.story();
