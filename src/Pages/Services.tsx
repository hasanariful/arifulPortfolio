import { motion } from "framer-motion";
import { FaPaintBrush, FaCode, FaLaptopCode, FaRobot, FaWordpress, FaFileCode } from "react-icons/fa";
import CounterSection from "../Components/CounterSection";

const services = [
  {
    id: "web-design",
    title: "Web Design",
    description: "I create modern, responsive, and user-friendly web designs. I focus on making every design cinematic and interactive to ensure users are engaged from the first glance using TailwindCSS, Figma, and Adobe tools.",
    icon: <FaPaintBrush size={40} className="text-sky-700" />,
  },
  {
    id: "web-development",
    title: "Web Development",
    description: "Building scalable and performance-optimized web applications using the MERN tech. I ensure high maintainability and scalability for every project, providing robust digital solutions.",
    icon: <FaCode size={40} className="text-sky-700" />,
  },
  {
    id: "frontend-backend",
    title: "Frontend & Backend",
    description: "Developing seamless user interfaces with React.js and powerful server-side logic with Node.js and Express. Specialized in REST APIs, Authentication, and Database management.",
    icon: <FaLaptopCode size={40} className="text-sky-700" />,
  },
  {
    id: "ai",
    title: "AI Integration",
    description: "Integrating smart AI tools into web applications, including Chatbots, Recommendation Systems, and Automation tools using Prompt Engineering and Machine Learning APIs.",
    icon: <FaRobot size={40} className="text-sky-700" />,
  },
  {
    id: "wordpress",
    title: "WordPress & Elementor",
    description: "Expertise in building customized, high-converting WordPress websites using Elementor. I provide flexible, easy-to-manage layouts tailored for businesses and blogs.",
    icon: <FaWordpress size={40} className="text-sky-700" />, 
  },
  {
    id: "design-to-code",
    title: "Design to Code",
    description: "Converting complex Figma and Photoshop designs into pixel-perfect, fully responsive, and high-performance web pages with clean and semantic code.",
    icon: <FaFileCode size={40} className="text-sky-700" />, 
  },
];

const Services = () => {
  return (
  <section className="bg-[#012d44]">
    <div className="min-h-screen py-10 px-6 md:px-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl sm:text-2xl md:text-3xl lg:text-5xl font-bold text-center mb-8 md:mb-12 pb-8 bg-linear-to-r from-sky-200 to-sky-800 bg-clip-text text-transparent">
          My Services
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {

            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={service.id}
                initial={{ x: isLeft ? -100 : 100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ 
                    duration: 0.8, 
                    delay: index * 0.1, 
                    ease: "easeOut" 
                }}
                className="bg-white/70 rounded-xl shadow-lg hover:shadow-cyan-500/20 transform hover:-translate-y-2 transition duration-300 p-8 flex flex-col items-center text-center"
              >
                <div className="mb-4">{service.icon}</div>
                <h2 className="text-2xl font-bold text-sky-900 mb-4">
                  {service.title}
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16">
            <CounterSection />
        </div>
      </div>
    </div>
  </section>
  );
};

export default Services;