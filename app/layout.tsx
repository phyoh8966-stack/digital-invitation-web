import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `${siteConfig.title} | Golden Hour Invitations`,
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.title} | Golden Hour Invitations`,
    description: siteConfig.description,
    type: "website",
    locale: "my_MM",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.title} | Golden Hour Invitations`,
    description: siteConfig.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="my" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
