import { serviceData } from "../data/serviceData";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ServiceSection = () => {
  const rowDirections = [
    { initial: { opacity: 0, x: -80 }, animate: { opacity: 1, x: 0 } }, // Left
    { initial: { opacity: 0, y: -80 }, animate: { opacity: 1, y: 0 } }, // Up (Row 1) or Down (Row 2)
    { initial: { opacity: 0, x: 80 }, animate: { opacity: 1, x: 0 } },  // Right
  ];

  return (
    <section className="py-16 bg-[#012d44]">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl sm:text-2xl md:text-3xl lg:text-5xl font-bold mb-8 md:mb-12 bg-linear-to-r from-sky-200 to-sky-800 bg-clip-text text-transparent pb-5">
          My Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceData.map((service, index) => {
            const colIndex = index % 3;
            const isSecondRow = index >= 3;

            let animation = { ...rowDirections[colIndex] };

            if (isSecondRow && colIndex === 1) {
              animation.initial = { opacity: 0, y: 80 };
            }

            return (
              <motion.div
                key={index}
                initial={animation.initial}
                whileInView={animation.animate}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  ease: "easeOut",
                  delay: (index % 3) * 0.2,
                }}
              >
                <Link
                  to={service.link}
                  className="bg-white/70 rounded-lg shadow-md p-6 hover:shadow-white/70 hover:-translate-y-2 transition-all duration-300 min-h-40 flex flex-col text-justify"
                >
                  <h3 className="text-xl font-semibold text-sky-900 mb-2 text-center">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.short}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <Link
          to="/services"
          className="inline-block mt-12 bg-linear-to-r from-sky-500 to-black/70 hover:from-black/70 hover:to-sky-500 font-semibold text-white px-8 py-3 rounded-full shadow-lg transition duration-400"
        >
          View All Services
        </Link>
      </div>
    </section>
  );
};

export default ServiceSection;