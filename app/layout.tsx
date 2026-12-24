import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "./globals.css";
import { profile } from "@/data/site";

export const metadata: Metadata = {
  title: `${profile.name}, software developer`,
  description: profile.intro,
  openGraph: { title: `${profile.name}, software developer`, description: profile.intro, type: "website" },
};

export const viewport: Viewport = { themeColor: "#1d1833", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
