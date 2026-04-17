import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface CounterCardProps {
  title: string;
  target: number;
  icon?: React.ReactNode;
  direction?: "left" | "up" | "right"; 
}

const CounterCard: React.FC<CounterCardProps> = ({ title, target, icon, direction = "up" }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
          setCount(0);
        }
      },
      { threshold: 0.5 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => {
      if (cardRef.current) observer.unobserve(cardRef.current);
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const duration = 1000;
      const increment = target / (duration / 50);
      const counter = setInterval(() => {
        start += increment;
        if (start >= target) {
          start = target;
          clearInterval(counter);
        }
        setCount(Math.floor(start));
      }, 50);
    }
  }, [isVisible, target]);

  const getInitial = () => {
    switch (direction) {
      case "left":
        return { opacity: 0, x: -70 };
      case "up":
        return { opacity: 0, x: 70 };
      case "right":
        return { opacity: 0, y: 70 };
      default:
        return { opacity: 0, y: 70 };
    }
  };

  return (
    <motion.div
      ref={cardRef}
      initial={getInitial()}
      animate={isVisible ? { opacity: 1, x: 0, y: 0 } : getInitial()}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="bg-white/80 rounded-lg shadow-md hover:shadow-lg hover:shadow-white/80 transform hover:-translate-y-2 transition-all duration-400 p-8 flex flex-col items-center"
    >
      <h2 className="text-4xl font-bold text-sky-900 mb-2 flex items-center gap-2">
        {count}+ {icon && <span>{icon}</span>}
      </h2>
      <p className="text-lg font-semibold text-gray-700">{title}</p>
    </motion.div>
  );
};

export default CounterCard;
