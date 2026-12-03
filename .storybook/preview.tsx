import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import addonThemes, { withThemeByClassName } from "@storybook/addon-themes";
import { definePreview, type ReactRenderer } from "@storybook/nextjs-vite";
import addonPseudoStates from "storybook-addon-pseudo-states";

import "@/app/globals.css";
import { jetbrainsMono, pretendard } from "@/app/fonts";
import { TooltipProvider } from "@/components/ui/tooltip";

document.documentElement.classList.add(
  pretendard.variable,
  jetbrainsMono.variable,
);

document.documentElement.lang = "ko";

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes(), addonPseudoStates()],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    nextjs: { appDirectory: true },
  },
  decorators: [
    withThemeByClassName<ReactRenderer>({
      themes: { light: "", dark: "dark" },
      defaultTheme: "light",
    }),
    (Story) => (
      <TooltipProvider>
        <div className="isolate bg-layer-default text-neutral">
          <Story />
        </div>
      </TooltipProvider>
    ),
  ],
});
