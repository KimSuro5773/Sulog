import { withThemeByClassName } from "@storybook/addon-themes";
import type { Preview, ReactRenderer } from "@storybook/nextjs-vite";

import "@/app/globals.css";
import { jetbrainsMono, pretendard } from "@/app/fonts";
import { TooltipProvider } from "@/components/ui/tooltip";

document.documentElement.classList.add(
  pretendard.variable,
  jetbrainsMono.variable,
);

document.documentElement.lang = "ko";

const preview: Preview = {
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
};

export default preview;
