import type { Route } from "next";

import preview from "#.storybook/preview";

import { Pagination } from "./pagination";

const getPageHref = (page: number): Route => `?page=${page}`;

const meta = preview.meta({
  title: "Components/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  args: {
    page: 1,
    totalPages: 12,
    getPageHref,
  },
  argTypes: {
    page: { control: { type: "number", min: 1 } },
    totalPages: { control: { type: "number", min: 1 } },
    getPageHref: { control: false },
  },
});

export const Default = meta.story();

export const MiddlePage = meta.story({
  args: { page: 7 },
});

export const LastPage = meta.story({
  args: { page: 12 },
});

export const FewPages = meta.story({
  args: { page: 2, totalPages: 3 },
});

export const SinglePage = meta.story({
  args: { totalPages: 1 },
});

export const States = meta.story({
  args: { totalPages: 5 },
  parameters: {
    controls: { disable: true },
    pseudo: {
      hover: ["#pagination-states li:nth-child(3) > a"],
      focusVisible: ["#pagination-states li:nth-child(4) > a"],
    },
  },
  render: (args) => (
    <div id="pagination-states" className="flex flex-col items-start gap-3">
      <Pagination {...args} />
      <p className="text-caption text-neutral-subtle">
        이전: 비활성 · 1: 현재 · 2: 호버 · 3: 포커스 · 4, 5: 기본
      </p>
    </div>
  ),
});

export const OnMobile = meta.story({
  args: { page: 7 },
  globals: {
    viewport: { value: "mobile1", isRotated: false },
  },
});
