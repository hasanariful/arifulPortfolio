
import { useEffect } from "react";
import { motion } from "framer-motion";
import { 
  SiMongodb, SiExpress, SiReact, 
  SiNodedotjs, SiNextdotjs, SiTailwindcss, SiWordpress 
} from "react-icons/si";

const Banner = () => {
  useEffect(() => {
    const canvas = document.getElementById("particles") as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; dx: number; dy: number; size: number }[] = [];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        dx: (Math.random() - 0.5) * 1.5,
        dy: (Math.random() - 0.5) * 1.5,
        size: Math.random() * 2 + 1,
      });
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(125, 211, 252, 0.5)"; 
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(125, 211, 252, ${0.2 - dist / 150})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    }
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const techStack = [
    { icon: <SiMongodb />, color: "text-[#47A248]", shadow: "shadow-green-500/50" },
    { icon: <SiExpress />, color: "text-white", shadow: "shadow-white/40" },
    { icon: <SiReact />, color: "text-[#61DAFB]", shadow: "shadow-sky-400/50" },
    { icon: <SiNodedotjs />, color: "text-[#339933]", shadow: "shadow-green-600/50" },
    { icon: <SiNextdotjs />, color: "text-white", shadow: "shadow-gray-200/50" },
    { icon: <SiTailwindcss />, color: "text-[#06B6D4]", shadow: "shadow-cyan-400/50" },
    { icon: <SiWordpress />, color: "text-[#21759B]", shadow: "shadow-blue-500/50" },
  ];

  return (
    <section className="relative h-screen flex items-center justify-center bg-[#011627] text-white overflow-hidden">
      <canvas id="particles" className="absolute inset-0"></canvas>
      <div className="absolute inset-0 bg-linear-to-b from-transparent to-[#011627]"></div>

      <div className="relative z-10 text-center px-4 w-full max-w-5xl">
        <motion.h1 
          initial={{ x: -150, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-5xl lg:text-7xl font-bold pb-5 bg-linear-to-r from-sky-200 to-sky-500 bg-clip-text text-transparent"
        >
          MERN Stack Developer
        </motion.h1>

        <motion.h2 
          initial={{ x: 150, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-3xl md:text-3xl font-bold pb-5 bg-linear-to-r from-sky-200 to-sky-500 bg-clip-text text-transparent"
        >
          Expert in Wordpress Customization & Elementor Page Builder
        </motion.h2>

        <motion.p 
          initial={{ x: -150, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-2xl text-sky-100/80 font-light tracking-wide"
        >
          Crafting Scalable Applications & Immersive Web Experiences
        </motion.p>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10 pt-8">
          {techStack.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 , duration: 0.3 }}
              whileHover={{ 
                scale: 1.3, 
                filter: "drop-shadow(0px 0px 15px currentColor)" 
              }}
              className={`text-4xl md:text-5xl ${tech.color} cursor-pointer drop-shadow-lg`}
              style={{ perspective: "1000px" }}
            >
              {tech.icon}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Banner;