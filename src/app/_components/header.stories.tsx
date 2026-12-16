import { userEvent, within } from "storybook/test";

import preview from "#.storybook/preview";
import { ThemeProvider } from "@/shared/provider/theme-provider";

import { Header } from "./header";

const meta = preview.meta({
  title: "Layout/Header",
  component: Header,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <ThemeProvider>
        <Story />
      </ThemeProvider>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    nextjs: { navigation: { pathname: "/" } },
  },
});

export const Home = meta.story();

export const Articles = meta.story({
  parameters: {
    nextjs: { navigation: { pathname: "/articles" } },
  },
});

export const ArticleDetail = meta.story({
  parameters: {
    nextjs: { navigation: { pathname: "/articles/sample-post" } },
  },
});

export const TagPage = meta.story({
  parameters: {
    nextjs: { navigation: { pathname: "/tags/Docker" } },
  },
});

export const OnMobile = meta.story({
  globals: {
    viewport: { value: "mobile1", isRotated: false },
  },
});

export const MobileMenuOpen = meta.story({
  globals: {
    viewport: { value: "mobile1", isRotated: false },
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "메뉴" }),
    );
  },
});
