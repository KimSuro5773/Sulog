import type { StorybookConfig } from "@storybook/nextjs-vite";
import tailwindcss from "@tailwindcss/vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  storySorts: [
    {
      order: [
        "Introduction",
        "Foundations",
        [
          "Color",
          "Typography",
          "Spacing",
          "Size",
          "Radius",
          "Shadow",
          "Motion",
          "Z-index",
          "Scrollbar",
        ],
        "Components",
        "Layout",
        "Markdown",
        "Home",
        "Post",
        "Series",
        "Search",
      ],
    },
  ],
  addons: [
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-themes",
    "storybook-addon-pseudo-states",
  ],
  framework: "@storybook/nextjs-vite",
  features: { backgrounds: false },
  async viteFinal(config) {
    const { mergeConfig } = await import("vite");
    return mergeConfig(config, { plugins: [tailwindcss()] });
  },
};

export default config;
