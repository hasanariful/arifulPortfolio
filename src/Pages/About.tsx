import AR from "../assets/ar.png";
import CertificationSection from "../Components/CertificationSection";
import Skills from "../Components/Skills";

const About = () => {
  return (
    <div className="bg-[#012d44] min-h-screen px-4 sm:px-10 md:px-20 text-gray-200 overflow-hidden">
      <div className="text-center py-8 md:py-5">
        <h1 className="text-3xl sm:text-2xl md:text-3xl lg:text-5xl font-bold bg-linear-to-r from-sky-200 to-sky-700 bg-clip-text text-transparent px-2 py-5 md:py-5">
          About My Creative Journey
        </h1>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-5 items-center">
        <div className="flex justify-center order-1 lg:order-1">
          <div className="relative group">
            <div className="absolute -inset-1 rounded-full bg-sky-500/30 blur-lg group-hover:bg-sky-500/50 transition duration-500"></div>

            <img
              src={AR}
              alt="Ariful Hasan"
              className="relative rounded-full shadow-xl shadow-sky-900/50 w-56 h-56 sm:w-72 sm:h-72 lg:w-75 lg:h-75 object-contain border-4 border-sky-900/30 transform hover:scale-105 transition duration-500"
            />
          </div>
        </div>

        <div className="space-y-6 text-center lg:text-left order-2 lg:order-2">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              I'm <span className="text-sky-400">Ariful Hasan</span>
            </h2>
            <h3 className="text-lg sm:text-xl font-medium text-sky-400">
              MERN-Stack Developer <span className="text-white">||</span> AI Enthusiastic
            </h3>
          </div>

          <div className="text-base sm:text-lg text-white/80 leading-relaxed space-y-4 px-2 sm:px-0">
            <p className="text-justify ">
              As a seasoned{" "}
              <span className="text-white font-semibold">
                MERN Stack Developer
              </span>
              , I'm specialized in crafting high-performance web applications
              using
              <span className="text-white">
                {" "}
                React.js, Next.js, and Node.js
              </span>
              . My approach combines technical precision with a cinematic design
              eye to create interactive digital experiences.
            </p>

            <p className="text-justify">
              Beyond standard web development, I am deeply involved in
              <span className="text-sky-300">
                {" "}
                Prompt Engineering, AI integration, <span className="text-white">and</span> Video Editing
              </span>
              . I love exploring the intersection of technology and creativity,
              constantly optimizing workflows and experimenting with network
              privacy and remote access tools.
            </p>

            <div className="border-l-4 border-sky-500 pl-4 italic bg-sky-900/30 py-4 rounded-r-lg text-left">
              <p>
                My core focus is on{" "}
                <span className="text-white">
                  scalability, maintainability, and seamless user experience
                </span>
                . I believe every project should be a perfect blend of robust logic and captivating aesthetics.
              </p>
            </div>

            <div className="border-l-4 border-sky-500 pl-4 italic bg-sky-900/30 py-4 rounded-r-lg text-left">
              <p>
                Also I've expertise in{" "}
                <span className="text-white">
                  Wordpress Theme Customization & Elementor Page Builder
                </span>
                . to build customized, high-converting Wordpress websites using Elementor.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 md:mt-32">
        <Skills />
      </div>

      <div className="mt-20 md:mt-32">
        <CertificationSection />
      </div>
    </div>
  );
};

export default About;
