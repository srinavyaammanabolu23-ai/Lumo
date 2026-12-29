import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./pastel.css";
import "./curriculum.css";
import "./reference.css";
import "./workspace.css";
import "./dark.css";
import "./polish.css";
import "./marketing.css";
import { themeBootstrap } from "@/modules/workspace/theme-script";
import { ThemeObserver } from "@/modules/workspace/preferences";
import { SiteHeader, SiteFooter } from "@/components/ui";
import { AccountProvider } from "@/modules/account/AccountProvider";

export const metadata: Metadata = {
  title: "LUMO | From concepts to confidence.",
  description:
    "A calm, interactive learning home for programming and software foundations.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>
        <AccountProvider>
          <ThemeObserver />
          <SiteHeader />
          {children}
          <SiteFooter />
        </AccountProvider>
      </body>
    </html>
  );
}
