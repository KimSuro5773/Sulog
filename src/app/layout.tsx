import type { Metadata } from "next";

import "./globals.css";
import { Footer } from "./_components/footer";
import { Header } from "./_components/header";
import { jetbrainsMono, pretendard } from "./fonts";
import { ThemeProvider } from "@/shared/provider/theme-provider";
import { Toaster } from "@/shared/ui/sonner";
import { TooltipProvider } from "@/shared/ui/tooltip";

export const metadata: Metadata = {
  title: {
    default: "Sulog",
    template: "%s | Sulog",
  },
  description: "배운 것을 기록하는 개발 블로그입니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${pretendard.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body>
        <ThemeProvider>
          <TooltipProvider>
            <div className="isolate grid min-h-dvh grid-cols-1 grid-rows-[auto_1fr_auto]">
              <Header />
              <main>{children}</main>
              <Footer />
            </div>
            <Toaster />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
