import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { FaPlay } from "react-icons/fa";
import CountUp from "react-countup";
import Testimony from "./Testimony";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <>
      {/* Hero section */}
      <section className="relative w-full min-h-[50vh] sm:min-h-screen overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/img/bg_1.jpg)" }}
        ></div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/60"></div>

        {/* Content */}
        <div
          className="relative z-10 flex flex-col items-center justify-center min-h-[50vh] sm:min-h-screen px-4 text-center uppercase"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <nav>
            <ul className="text-white flex gap-2 tracking-[0.3em] text-sm sm:text-base">
              <li>
                <Link to={"/"}>Home</Link>
              </li>
              <li>
                <span>About</span>
              </li>
            </ul>
          </nav>
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white drop-shadow-lg mb-6 tracking-[0.3em] font-bold max-w-3xl">
            About Us
          </h1>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-[#FCFBF4] py-12 sm:py-16">
        <div
          className="grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-10 px-6 sm:px-10 lg:px-20"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {/* Left Image with Play button */}
          <div className="relative w-full h-full flex items-center justify-center">
            <img
              src="/img/about (1).jpg"
              alt="about"
              className="w-full max-w-[500px] h-[400px] sm:h-[500px] lg:h-[600px] object-cover rounded-lg"
            />

            {/* Play button */}
            <Link
              to={"https://vimeo.com/45830194"}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute flex items-center justify-center"
            >
              <span className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full bg-[#82ae46] hover:scale-110 transition-transform duration-300">
                <FaPlay className="text-white text-sm sm:text-base lg:text-xl ml-1" />
                <span className="absolute w-full h-full rounded-full bg-[#82ae46] opacity-50 animate-ping"></span>
              </span>
            </Link>
          </div>

          {/* Right Content */}
          <div className="flex flex-col justify-center text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
              Welcome to Vegefoods an eCommerce website
            </h2>
            <p className="text-gray-500 mt-6 text-sm sm:text-base leading-relaxed">
              Far far away, behind the word mountains, far from the countries
              Vokalia and Consonantia, there live the blind texts. Separated
              they live in Bookmarksgrove right at the coast of the Semantics, a
              large language ocean.
            </p>
            <p className="text-gray-500 py-6 text-sm sm:text-base leading-relaxed">
              But nothing the copy said could convince her and so it didn’t take
              long until a few insidious Copy Writers ambushed her, made her
              drunk with Longe and Parole and dragged her into their agency.
            </p>
            <button className="px-6 py-2 text-sm sm:text-base font-semibold rounded-full bg-[#82ae46] text-white hover:bg-white hover:text-[#82ae46] border border-[#82ae46] transition-all duration-300">
              Shop Now
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative w-full min-h-[50vh] sm:min-h-[60vh] overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/img/bg_3.jpg)" }}
        ></div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white/60"></div>

        {/* Content */}
        <div
          className="relative flex flex-col z-10 items-center justify-center min-h-[50vh] sm:min-h-[60vh] px-4"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-20 text-center">
            {/* 1st */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-semibold">
                <CountUp start={1} end={10000} duration={3} separator="," />
              </h1>
              <p className="text-gray-600 uppercase mt-2 sm:mt-4 text-xs sm:text-sm">
                Happy Customers
              </p>
            </div>

            {/* 2nd */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-semibold">
                <CountUp start={1} end={100} duration={2} />
              </h1>
              <p className="text-gray-600 uppercase mt-2 sm:mt-4 text-xs sm:text-sm">
                Successful Orders
              </p>
            </div>

            {/* 3rd */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-semibold">
                <CountUp start={1} end={1000} duration={3} />
              </h1>
              <p className="text-gray-600 uppercase mt-2 sm:mt-4 text-xs sm:text-sm">
                Daily Visitors
              </p>
            </div>

            {/* 4th */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-semibold">
                <CountUp start={1} end={100} duration={2} />
              </h1>
              <p className="text-gray-600 uppercase mt-2 sm:mt-4 text-xs sm:text-sm">
                Partners
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimony Section */}
      <section>
        <Testimony />
      </section>
    </>
  );
};

export default About;
