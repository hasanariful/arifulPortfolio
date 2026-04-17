import { useEffect, useRef, useState } from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaFigma,
  FaWordpress,
  FaElementor,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiMongodb,
  SiBootstrap,
  SiAdobephotoshop,
  SiCanva,
} from "react-icons/si";

interface Skill {
  skill: string;
  percentage: number;
  color: string;
  icon: React.ReactNode;
}

const skills: Skill[] = [
  { skill: "HTML", percentage: 90, color: "#E34F26", icon: <FaHtml5 /> },
  { skill: "CSS", percentage: 85, color: "#1572B6", icon: <FaCss3Alt /> },
  { skill: "JavaScript", percentage: 80, color: "#F7DF1E", icon: <FaJs /> },
  { skill: "React.js", percentage: 80, color: "#61DAFB", icon: <FaReact /> },
  { skill: "Next.js", percentage: 75, color: "#000000", icon: <SiNextdotjs /> },
  {
    skill: "Tailwind",
    percentage: 85,
    color: "#06B6D4",
    icon: <SiTailwindcss />,
  },
  {
    skill: "Bootstrap",
    percentage: 85,
    color: "#8412fb",
    icon: <SiBootstrap />,
  },
  {
    skill: "TypeScript",
    percentage: 80,
    color: "#3178C6",
    icon: <SiTypescript />,
  },
  { skill: "Node.js", percentage: 75, color: "#339933", icon: <FaNodeJs /> },
  { skill: "MongoDB", percentage: 70, color: "#47A248", icon: <SiMongodb /> },
  { skill: "Figma", percentage: 80, color: "#F24E1E", icon: <FaFigma /> },
  {
    skill: "Photoshop",
    percentage: 70,
    color: "#001e36",
    icon: <SiAdobephotoshop />,
  },
  { skill: "Canva", percentage: 70, color: "#27C6DB", icon: <SiCanva /> },
  {
    skill: "Wordpress",
    percentage: 80,
    color: "#424242",
    icon: <FaWordpress />,
  },
  {
    skill: "Elementor",
    percentage: 80,
    color: "#BA32C7",
    icon: <FaElementor />,
  },
];

const Skills = () => {
  return (
    <section className="py-5 bg-[#0e384f] rounded-xl">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold bg-linear-to-r from-sky-200 to-sky-700 bg-clip-text text-transparent pb-5">
            My Expertise
          </h2>
          <p className="text-slate-400 text-md font-medium">
            Technologies That I Love To Apply In My Projects
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {skills.map((item, index) => (
            <SkillCircle key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

const SkillCircle: React.FC<Skill> = ({ skill, percentage, color, icon }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 },
    );
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = isVisible
    ? circumference - (percentage / 100) * circumference
    : circumference;

  return (
    <div
      ref={domRef}
      className="group flex flex-col items-center p-6 bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-slate-100"
    >
      <div className="relative flex items-center justify-center">
        <svg width="110" height="110" className="transform -rotate-90">
          <circle
            cx="55"
            cy="55"
            r={radius}
            stroke="#f1f5f9"
            strokeWidth="8"
            fill="transparent"
          />
          <circle
            cx="55"
            cy="55"
            r={radius}
            stroke={color}
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            style={{
              strokeDashoffset,
              transition: "stroke-dashoffset 2s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            strokeLinecap="round"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div
            className="text-2xl mb-1 transition-transform duration-500 group-hover:scale-110"
            style={{ color: color }}
          >
            {icon}
          </div>
          <span className="text-xs font-bold text-slate-400">
            {isVisible ? percentage : 0}%
          </span>
        </div>
      </div>

      <h3 className="mt-4 font-bold text-slate-700 text-sm tracking-wide">
        {skill}
      </h3>
    </div>
  );
};

export default Skills;
