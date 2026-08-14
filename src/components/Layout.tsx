import Image from "next/image";
import Link from "next/link";
import { AnimationCanvas } from "@/components/three/AnimationCanvas";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-indigo-600 font-bold text-lg">AI Generalist</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#projects"
            className="text-gray-600 hover:text-indigo-600 transition-colors text-sm font-medium"
          >
            Projects
          </Link>
          <Link
            href="#about"
            className="text-gray-600 hover:text-indigo-600 transition-colors text-sm font-medium"
          >
            About
          </Link>
          <Link
            href="#contact"
            className="text-gray-600 hover:text-indigo-600 transition-colors text-sm font-medium"
          >
            Contact
          </Link>
        </div>
        <div className="hidden md:block">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-indigo-600 text-white px-4 py-2 rounded-full font-medium hover:bg-indigo-500 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="py-12 bg-gray-800 text-gray-300">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm">
          2024 AI Generalist • Built with Next.js & Three.js
        </p>
      </div>
    </footer>
  );
};

export const PortfolioLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>AI Generalist - Portfolio</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
        />
        <script>
          tailwind.config = {
            content: [
              "./src/**/*.{js,ts,jsx,tsx}",
              "./app/**/*.{js,ts,jsx,tsx}",
            ],
            theme: {
              extend: {
                fontFamily: {
                  sans: ["Inter", "sans-serif"],
                },
              },
            },
          };
        </script>
      </head>
      <body className="font-sans antialiased">
        <Navigation />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
        <AnimationCanvas />
      </body>
    </html>
  );
};