import preview from "#.storybook/preview";

import { Footer } from "./footer";

const meta = preview.meta({
  title: "Layout/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
});

export const Default = meta.story();

export const OnMobile = meta.story({
  globals: {
    viewport: { value: "mobile1", isRotated: false },
  },
});
