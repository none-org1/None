import Image from "next/image";
import { AnimationCanvas } from "@/components/three/AnimationCanvas";
import { FloatingObjects } from "@/components/three/Objects";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-indigo-50 to-violet-50 relative">
      <AnimationCanvas className="relative w-full h-[600px]">
        <FloatingObjects />
      </AnimationCanvas>
      <div className="absolute inset-0 bg-gradient-to-t from-indigo-600/70 via-transparent to-transparent opacity-80"></div>
      <div className="relative z-10 text-center px-4 max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-wider">
          AI Generalist
        </h1>
        <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto leading-relaxed">
          Transforming ideas into intelligent solutions with cutting-edge AI and creative technology
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="bg-white text-indigo-600 px-6 py-3 rounded-full font-medium hover:bg-indigo-600 transition-colors"
          >
            View Projects
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-indigo-600 text-white px-6 py-3 rounded-full font-medium hover:bg-indigo-500 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
};