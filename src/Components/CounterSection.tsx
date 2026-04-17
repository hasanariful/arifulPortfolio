
import CounterCard from "./CounterCard";
import { FaRocket, FaCheckCircle, FaLaptopCode } from "react-icons/fa";

const CounterSection = () => {
  return (
    <section className="py-5 bg-[#012d44]">
      <div className="container mx-auto px-6 pb-10">
        <h2 className="text-3xl sm:text-2xl md:text-3xl lg:text-5xl font-bold mb-8 md:mb-12 bg-linear-to-r from-sky-200 to-sky-800 bg-clip-text text-transparent text-center py-8">
          My Project Status
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <CounterCard title="Running Projects" target={12} icon={<FaRocket />} direction="left" />
          <CounterCard title="Completed Projects" target={20} icon={<FaCheckCircle />} direction="right" />
          <CounterCard title="Practice Projects" target={50} icon={<FaLaptopCode />} direction="up" />
        </div>
      </div>
    </section>
  );
};

export default CounterSection;
