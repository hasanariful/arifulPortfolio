import { Link } from "react-router-dom";
import { FaPersonWalkingArrowRight } from "react-icons/fa6";

const AboutSection = () => {
  return (
    <section className="bg-[#012d44] py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-2xl md:text-3xl lg:text-5xl font-bold mb-8 md:mb-12 bg-linear-to-r from-sky-200 to-sky-800 bg-clip-text text-transparent">
          About Me
        </h2>

        <div className="max-w-4xl mx-auto mb-10 md:mb-14 space-y-6">
          <p className="text-base sm:text-md md:text-xl lg:text-xl text-gray-300 leading-relaxed text-center md:text-justify lg:text-center">
            Hi, I'm <span className="text-sky-400 font-bold">Ariful Hasan</span>, a
            passionate <span className="text-sky-400 font-semibold">MERN Stack Developer</span>{" "}
            dedicated to building modern, scalable, and user-centric web applications. 
            With expertise in <span className="text-white">React.js, TailwindCSS, Node.js, and MongoDB</span>, 
            I bridge the gap between clean code and stunning design. 
            I thrive on blending technical logic with creative aesthetics—incorporating 
            animations and AI-driven insights to deliver digital experiences that are not 
            just functional, but truly memorable.
          </p>
        </div>

        <div className="mt-6 md:mt-10">
          <Link
            to="/about"
            className="group relative inline-flex items-center justify-center px-6 py-3 sm:px-10 sm:py-4 overflow-hidden font-bold text-white transition-all duration-500 rounded-full bg-linear-to-r from-sky-500 to-black/70 hover:from-black/70 hover:to-sky-500 shadow-xl hover:shadow-sky-500/20"
          >
            <span className="text-sm sm:text-base md:text-lg transition-all duration-300 group-hover:pr-2">
              Discover My Journey
            </span>
            <span className="inline-block transition-all duration-300 transform translate-x-0 group-hover:translate-x-1 pl-2 text-xl">
              <FaPersonWalkingArrowRight />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;