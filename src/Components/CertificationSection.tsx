import { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/swiper.css";
import "swiper/swiper-bundle.css";
import { certificationData } from "../data/certificationData";

const CertificationSection = () => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    if (swiperRef.current) {
      if (selectedImg) {
        swiperRef.current.autoplay.stop();
      } else {
        swiperRef.current.autoplay.start();
      }
    }
  }, [selectedImg]);

  return (
    <section className="py-12 bg-[#012d44]">
      <div className="container mx-auto px-4 md:px-6 text-center bg-[#0e384f] rounded-xl py-10 relative">
        <h2 className="text-4xl font-bold mb-10 pb-2 bg-linear-to-r from-sky-200 to-sky-800 bg-clip-text text-transparent tracking-tight">
          My Certifications
        </h2>

        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          modules={[Autoplay, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {certificationData.map((cert, index) => (
            <SwiperSlide key={index}>
              <div
                className="bg-white/90 rounded-lg shadow-lg p-4 mb-7 hover:-translate-y-2 transition-transform duration-300 h-full flex flex-col cursor-pointer"
                onClick={() => setSelectedImg(cert.image)}
              >
                <div className="grow flex items-center justify-center bg-gray-100 rounded-md mb-4 overflow-hidden group">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="max-w-full max-h-48 object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-auto">
                  <h3 className="text-lg font-bold text-sky-900 leading-tight line-clamp-2">
                    {cert.title}
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    {cert.issuer} • {cert.year}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {selectedImg && (
          <div
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 p-4"
            onClick={() => setSelectedImg(null)}
          >
            <div
              className="relative max-w-4xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute -top-12 right-0 text-white text-4xl font-bold hover:text-sky-400 transition"
                onClick={() => setSelectedImg(null)}
              >
                &times;
              </button>
              <img
                src={selectedImg}
                alt="Full Certificate"
                className="max-w-full max-h-[85vh] rounded-lg shadow-2xl border-2 border-sky-800"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CertificationSection;
