import { useState, useEffect } from "react";
import {
  FaFacebook,
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaTimesCircle,
  FaCheckCircle,
  FaWhatsapp, 
  FaTelegramPlane
} from "react-icons/fa";

const ContactSection = () => {
  const [popup, setPopup] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (popup) {
      const timer = setTimeout(() => setPopup(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [popup]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch("https://formspree.io/f/mkokrzar", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setPopup({ 
          type: "success", 
          message: "Message sent successfully!" });
        (e.target as HTMLFormElement).reset();
      } else {
        throw new Error();
      }
    } catch (error) {
      setPopup({
        type: "error",
        message: "Failed to send message. Try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-[#012d44] text-white relative">
      <div className="container mx-auto px-6 py-10 max-w-4xl">
        <h2 className="text-3xl sm:text-2xl md:text-3xl lg:text-5xl font-bold text-center mb-8 md:mb-12 bg-linear-to-r from-sky-200 to-sky-800 bg-clip-text text-transparent">Contact Me</h2>

        <div className="flex justify-center gap-6 mb-10">
          {[
            {
              icon: <FaFacebook size={24} />,
              link: "https://www.facebook.com/arifulhasan13",
            },
            {
              icon: <FaLinkedin size={24} />,
              link: "https://www.linkedin.com/in/hasanariful/",
            },
            {
              icon: <FaGithub size={24} />,
              link: "https://github.com/hasanariful",
            },
            {
              icon: <FaWhatsapp  size={24} />,
              link: "https://wa.me/8801673963770",
            },
            {
              icon: <FaTelegramPlane   size={24} />,
              link: "https://t.me/@arifulhasan22",
            },
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center bg-sky-700 rounded-full hover:bg-white hover:text-sky-700 hover:scale-110 transition duration-300 shadow-md hover:shadow-sky-400"
            >
              {item.icon}
            </a>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-10 mb-10">
          <a
            href="mailto:arifulhasan90r@gmail.com"
            className="flex items-center gap-3 text-lg hover:text-sky-400 transition-all group"
          >
            <FaEnvelope className="group-hover:animate-bounce" />
            <span>hasanariful0009@gmail.com</span>
          </a>

          <a
            href="tel:+8801673963770"
            className="flex items-center gap-3 text-lg hover:text-sky-400 transition-all group"
          >
            <FaPhone className="group-hover:animate-bounce" />
            <span>+8801673963770</span>
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white/20 transition"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white/20 transition"
            />
          </div>
          <input
            type="tel"
            name="phone"
            placeholder="Your Mobile Number"
            required
            className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white/20 mb-6 transition"
          />
          <textarea
            name="message"
            placeholder="How can I help you?"
            rows={4}
            required
            className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white/20 mb-6 transition resize-none"
          ></textarea>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full md:w-max px-10 py-4 block mx-auto font-bold rounded-full transition duration-300 shadow-lg 
              ${isSubmitting ? "bg-gray-500 cursor-not-allowed" : "bg-linear-to-r from-sky-500 to-black/70 hover:from-black/70 hover:to-sky-500 text-white"}`}
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>

      {popup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
          <div className="bg-white text-black rounded-2xl p-8 w-80 text-center shadow-2xl transition-all">
            <div
              className={`text-6xl mb-4 flex justify-center ${popup.type === "success" ? "text-green-500" : "text-red-500"}`}
            >
              {popup.type === "success" ? <FaCheckCircle /> : <FaTimesCircle />}
            </div>

            <p className="text-lg font-semibold text-gray-800">
              {popup.message}
            </p>

            <button
              onClick={() => setPopup(null)}
              className="mt-6 px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-black transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ContactSection;
