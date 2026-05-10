import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PromptOps — Enterprise AI Prompt Engineering Platform",
  description:
    "Version control, test, and optimize your AI prompts. The engineering platform built for teams that ship AI products.",
  openGraph: {
    title: "PromptOps",
    description: "Version control, test, and optimize your AI prompts.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-zinc-900 antialiased">{children}</body>
    </html>
  );
}
