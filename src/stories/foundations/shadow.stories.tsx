import preview from "#.storybook/preview";

import { type ShadowToken, ShadowTokenList } from "./shadow-token-list";

const shadowTokens: ShadowToken[] = [
  {
    className: "shadow-md",
    cssVar: "--elevation-md",
    usage: "드롭다운, 팝오버 등 떠 있는 요소",
  },
];

const meta = preview.meta({
  title: "Foundations/Shadow",
  component: ShadowTokenList,
  parameters: {
    controls: { disable: true },
  },
});

export const Shadow = meta.story({
  args: { tokens: shadowTokens },
});
