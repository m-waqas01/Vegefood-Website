import React from "react";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Hero = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // whether animation should happen only once
    });
  }, []);

  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/img/bg_1.jpg)" }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/60"></div>

      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center uppercase"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <nav>
          <ul className="text-white flex gap-2 tracking-[0.3em]">
            <li>
              <Link to={"/"}>Home</Link>
            </li>
            <li>
              <span>/Shop</span>
            </li>
          </ul>
        </nav>
        <h1 className="text-2xl sm:text-2xl md:text-3xl text-white drop-shadow-lg mb-6 tracking-[0.3em] font-bold max-w-3xl">
          Products
        </h1>
      </div>
    </section>
  );
};

export default Hero;
