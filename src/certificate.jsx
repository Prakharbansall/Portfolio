import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";
import { IoArrowBackOutline, IoArrowForwardOutline } from "react-icons/io5";
import { certificates } from "./data/site";
import SectionHeading from "./components/SectionHeading";
import usePrefersReducedMotion from "./hooks/usePrefersReducedMotion";

export default function CertificateCarousel() {
  const reduced = usePrefersReducedMotion();

  return (
    <section id="certificates" className="py-16 sm:py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="Credentials" title="Certificates" />
        <div className="relative">
          <Swiper
            effect="coverflow"
            grabCursor
            centeredSlides
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            loop
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 2,
              slideShadows: false,
            }}
            navigation={{
              nextEl: ".cert-next",
              prevEl: ".cert-prev",
            }}
            autoplay={reduced ? false : { delay: 3500, disableOnInteraction: false }}
            modules={[Navigation, EffectCoverflow, Autoplay]}
            className="pb-4"
          >
            {certificates.map((cert) => (
              <SwiperSlide key={cert.name}>
                <a
                  href={cert.img}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card block overflow-hidden mx-2"
                >
                  <img
                    src={cert.img}
                    alt={cert.name}
                    width={640}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-48 sm:h-56 object-cover"
                  />
                  <p className="p-4 text-center text-slate-200 text-sm font-medium">{cert.name}</p>
                </a>
              </SwiperSlide>
            ))}
          </Swiper>
          <button
            type="button"
            className="cert-prev absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full w-10 h-10 grid place-items-center bg-white/10 hover:bg-white/20"
            aria-label="Previous certificate"
          >
            <IoArrowBackOutline />
          </button>
          <button
            type="button"
            className="cert-next absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full w-10 h-10 grid place-items-center bg-white/10 hover:bg-white/20"
            aria-label="Next certificate"
          >
            <IoArrowForwardOutline />
          </button>
        </div>
      </div>
    </section>
  );
}
