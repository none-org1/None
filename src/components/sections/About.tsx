import Image from "next/image";

export const About = () => {
  return (
    <section id="about" className="py-24 bg-indigo-50 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-indigo-600 mb-6">About Me</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <p className="text-gray-600 text-lg leading-relaxed">
                AI Generalist passionate about bridging the gap between artificial intelligence 
                and creative technology. I specialize in building intelligent systems, creating 
                immersive digital experiences, and pushing the boundaries of what's possible 
                with generative AI and three.js.
              </p>
              <ul className="mt-6 space-y-3 text-gray-500">
                <li className="flex items-center">
                  <span className="w-3 h-3 bg-indigo-600 rounded-full mr-3"></span>
                  Machine Learning & Deep Learning
                </li>
                <li className="flex items-center">
                  <span className="w-3 h-3 bg-indigo-600 rounded-full mr-3"></span>
                  3D & Interactive Graphics
                </li>
                <li className="flex items-center">
                  <span className="w-3 h-3 bg-indigo-600 rounded-full mr-3"></span>
                  Creative Technology
                </li>
              </ul>
            </div>
            <Image
              src="/placeholder-avatar.png"
              alt="AI Generalist avatar"
              className="rounded-2xl border border-indigo-200"
              width={400}
              height={400}
            />
          </div>
        </div>
      </div>
    </section>
  );
};