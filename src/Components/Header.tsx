import { useState } from "react";
import { NavLink } from "react-router-dom";
import ArLogo1 from "../assets/arLogo1.png";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#012d44] px-4 sticky top-0 z-20">
      <div className="h-16 flex items-center justify-between">
        <div>
          <img src={ArLogo1} alt="Logo" className="w-32 h-auto object-contain" />
        </div>

        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        <div className="hidden md:block text-white text-lg me-4">
          <ul className="flex items-center gap-10">
            <li><NavLink to="/" className={({ isActive }) => isActive ? "text-sky-400 font-semibold border-b-2" : "hover:text-sky-300"} end>Home</NavLink></li>
            <li><NavLink to="/about" className={({ isActive }) => isActive ? "text-sky-400 font-semibold border-b-2" : "hover:text-sky-300"} end>About Me</NavLink></li>
            <li><NavLink to="/services" className={({ isActive }) => isActive ? "text-sky-400 font-semibold border-b-2" : "hover:text-sky-300"} end>Services</NavLink></li>
            <li><NavLink to="/project" className={({ isActive }) => isActive ? "text-sky-400 font-semibold border-b-2" : "hover:text-sky-300"} end>Project</NavLink></li>
            <li><NavLink to="/contact" className={({ isActive }) => isActive ? "text-sky-400 font-semibold border-b-2" : "hover:text-sky-300"} end>Contact</NavLink></li>
          </ul>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="md:hidden bg-sky-900 text-white text-lg rounded-b-lg shadow-lg overflow-hidden"
          >
            <ul className="flex flex-col items-start gap-4 p-4">
              <li className="w-2/3 border-b-2 p-2.5 hover:translate-x-5 hover:border-sky-300 transition duration-400 transition-translate"><NavLink to="/" className={({ isActive }) => isActive ? "text-sky-400 font-semibold" : "hover:text-sky-300"} end onClick={() => setIsOpen(false)}>Home</NavLink></li>
              <li className="w-2/3 border-b-2 p-2.5 hover:translate-x-5 hover:border-sky-300 transition duration-400 transition-translate"><NavLink to="/about" className={({ isActive }) => isActive ? "text-sky-400 font-semibold" : "hover:text-sky-300"} onClick={() => setIsOpen(false)}>About Me</NavLink></li>
              <li className="w-2/3 border-b-2 p-2.5 hover:translate-x-5 hover:border-sky-300 transition duration-400 transition-translate"><NavLink to="/services" className={({ isActive }) => isActive ? "text-sky-400 font-semibold" : "hover:text-sky-300"} onClick={() => setIsOpen(false)}>Services</NavLink></li>
              <li className="w-2/3 border-b-2 p-2.5 hover:translate-x-5 hover:border-sky-300 transition duration-400 transition-translate"><NavLink to="/project" className={({ isActive }) => isActive ? "text-sky-400 font-semibold" : "hover:text-sky-300"} onClick={() => setIsOpen(false)}>Project</NavLink></li>
              <li className="w-2/3 border-b-2 p-2.5 hover:translate-x-5 hover:border-sky-300 transition duration-400 transition-translate"><NavLink to="/contact" className={({ isActive }) => isActive ? "text-sky-400 font-semibold" : "hover:text-sky-300"} onClick={() => setIsOpen(false)}>Contact</NavLink></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Header;
