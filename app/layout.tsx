import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { APP_NAME, APP_TAGLINE } from "@/lib/config";
import { DevToolsGear } from "@/components/DevToolsGear";

export const metadata: Metadata = {
  title: `${APP_NAME} | Matrix subspace finder`,
  description: APP_TAGLINE,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider defaultTheme="system" storageKey="four-spaces-theme">
          {children}
        </ThemeProvider>
        <DevToolsGear />
      </body>
    </html>
  );
}
