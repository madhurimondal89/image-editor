import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Image Editor Pro - Free Online Photo Editor | ImageCompress.in",
  description:
    "A fast, free, and 100% client-side online image editor. Adjust brightness, contrast, filters, crop, rotate, draw, add text & frames directly in your browser with zero server uploads.",
  keywords: [
    "image editor",
    "online photo editor",
    "free image editor",
    "crop image",
    "photo filters",
    "client-side image editor",
    "imagecompress.in",
  ],
  metadataBase: new URL("https://imageeditor.imagecompress.in"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Image Editor Pro",
    title: "Image Editor Pro - Free Online Photo Editor",
    description:
      "100% client-side online image editor. Adjust colors, apply presets, crop, rotate, draw, add text and frames in your browser.",
    url: "https://imageeditor.imagecompress.in/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Image Editor Pro - Free Online Photo Editor",
    description:
      "100% client-side online image editor. Adjust colors, apply presets, crop, rotate, draw, add text and frames in your browser.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@700&family=Instrument+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
