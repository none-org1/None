import "./globals.css";
import { PortfolioLayout } from "@/components/Layout";

export const metadata = {
  title: "AI Generalist - Portfolio",
  description: "Portfolio website for AI Generalist with three.js animations",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>AI Generalist - Portfolio</title>
      </head>
      <body>
        <PortfolioLayout>
          {children}
        </PortfolioLayout>
      </body>
    </html>
  );
}