import Image from "next/image";
import { useRef } from "react";
import { Circle, Mesh } from "three";
import { useFrame } from "@react-three/fiber";

export const Projects = () => {
  const ref = useRef();

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.005;
    }
  });

  return (
    <section id="projects" className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-indigo-600 mb-6">Featured Projects</h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            Explore selected projects demonstrating AI integration and creative coding
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <article className="group bg-gray-50 rounded-2xl p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-medium text-indigo-600 mb-2">AI Portfolio Assistant</h3>
              <p className="text-gray-500 text-sm mb-4">
                Intelligent assistant that helps you build and optimize portfolio websites
              </p>
              <div className="h-12 bg-gradient-to-r from-indigo-100 to-violet-100 rounded-xl overflow-hidden group-hover:scale-105 transition-transform"></div>
            </article>

            <article className="group bg-gray-50 rounded-2xl p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-medium text-indigo-600 mb-2">Neural Design System</h3>
              <p className="text-gray-500 text-sm mb-4">
                AI-powered design system generation with adaptive component architecture
              </p>
              <div className="h-12 bg-gradient-to-r from-indigo-100 to-violet-100 rounded-xl overflow-hidden group-hover:scale-105 transition-transform"></div>
            </article>

            <article className="group bg-gray-50 rounded-2xl p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-medium text-indigo-600 mb-2">Chat & Create</h3>
              <p className="text-gray-500 text-sm mb-4">
                Real-time collaborative AI creation platform with seamless integration
              </p>
              <div className="h-12 bg-gradient-to-r from-indigo-100 to-violet-100 rounded-xl overflow-hidden group-hover:scale-105 transition-transform"></div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};