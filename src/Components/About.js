import React from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FaPlay } from "react-icons/fa";
import CountUp from "react-countup";
import Testimony from "./Testimony";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // whether animation should happen only once
    });
  }, []);
  return (
    <>
      {/* Hero section */}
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
                <span>About</span>
              </li>
            </ul>
          </nav>
          <h1 className="text-2xl sm:text-2xl md:text-3xl text-white drop-shadow-lg mb-6 tracking-[0.3em] font-bold max-w-3xl">
            About Us
          </h1>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-[#FCFBF4]">
        <div
          className="grid lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 px-10"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className="relative w-full h-full flex items-center justify-center">
            <img
              src="/img/about (1).jpg"
              alt=""
              className="w-[500px] h-[600px] object-cover"
            />

            {/* Play button with ripple animation */}
            <Link
              to={"https://vimeo.com/45830194"}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute flex items-center justify-center"
            >
              <span className="relative flex items-center justify-center w-24 h-24 rounded-full bg-[#82ae46] hover:scale-110 transition-transform duration-300">
                <FaPlay className="text-white text-xl ml-1" />

                {/* Animated ripple effect */}
                <span className="absolute w-full h-full rounded-full bg-[#82ae46] opacity-50 animate-ping"></span>
              </span>
            </Link>
          </div>
          <div>
            <div className="mt-24" data-aos="fade-up" data-aos-delay="100">
              <h2 className="text-4xl font-bold">
                Welcome to Vegefoods an eCommerce website
              </h2>
              <p className="text-gray-400 mt-8">
                Far far away, behind the word mountains, far from the countries
                Vokalia and Consonantia, there live the blind texts. Separated
                they live in Bookmarksgrove right at the coast of the Semantics,
                a large language ocean.
              </p>
              <p className="text-gray-400 py-6">
                But nothing the copy said could convince her and so it didn’t
                take long until a few insidious Copy Writers ambushed her, made
                her drunk with Longe and Parole and dragged her into their
                agency, where they abused her for their.
              </p>
              <button className="px-4 py-2 text-center font-semibold rounded-full bg-[#82ae46] text-white hover:bg-white hover:text-[#82ae46] border border-[#82ae46] ">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full min-h-[60vh] overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/img/bg_3.jpg)" }}
        ></div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white/60"></div>

        {/* Content */}
        <div
          className="relative flex flex-col z-10 items-center justify-center min-h-[60vh] px-4 text-center uppercase"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-20">
            {/* 1st */}
            <div className="flex flex-col items-center">
              <h1 className="text-3xl font-semibold">
                <CountUp start={1} end={10000} duration={3} separator="," />
              </h1>
              <p className="text-gray-600 uppercase mt-4 text-sm">
                Happy Customers
              </p>
            </div>

            {/* 2nd */}
            <div className="flex flex-col items-center">
              <h1 className="text-3xl font-semibold">
                <CountUp start={1} end={100} duration={2} />
              </h1>
              <p className="text-gray-600 uppercase mt-4 text-sm">
                Successful Orders
              </p>
            </div>

            {/* 3rd */}
            <div className="flex flex-col items-center">
              <h1 className="text-3xl font-semibold">
                <CountUp start={1} end={1000} duration={3} />
              </h1>
              <p className="text-gray-600 uppercase mt-4 text-sm">
                Daily Visitors
              </p>
            </div>

            {/* 4th */}
            <div className="flex flex-col items-center">
              <h1 className="text-3xl font-semibold">
                <CountUp start={1} end={100} duration={2} />
              </h1>
              <p className="text-gray-600 uppercase mt-4 text-sm">Partners</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <Testimony />
      </section>
    </>
  );
};

export default About;
