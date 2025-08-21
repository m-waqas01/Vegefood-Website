import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { FaCircleExclamation } from "react-icons/fa6";
import AOS from "aos";
import "aos/dist/aos.css";

const Contact = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // whether animation should happen only once
    });
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full min-h-[60vh] sm:min-h-screen overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/img/bg_1.jpg)" }}
        ></div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/60"></div>

        {/* Content */}
        <div
          className="relative z-10 flex flex-col items-center justify-center min-h-[60vh] sm:min-h-screen px-4 text-center uppercase"
          data-aos="fade-up"
        >
          <nav>
            <ul className="text-white flex gap-2 tracking-[0.3em] text-sm sm:text-base">
              <li>
                <Link to={"/"}>Home</Link>
              </li>
              <li>
                <span>Contact Us</span>
              </li>
            </ul>
          </nav>
          <h1 className="text-xl sm:text-2xl md:text-3xl text-white drop-shadow-lg mb-6 tracking-[0.3em] font-bold max-w-3xl">
            Contact Us
          </h1>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-[#F8F5E6]">
        {/* Contact Info Cards */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 px-4 sm:px-8 md:px-16 py-10 sm:py-16 lg:pt-24"
          data-aos="fade-up"
        >
          <div className="p-6 sm:p-8 bg-white text-center sm:text-left">
            <p className="text-gray-400 text-sm sm:text-base">
              Address: 198 West 21th Street, Suite 721 New York NY 10016
            </p>
          </div>
          <div className="p-6 sm:p-8 bg-white text-center sm:text-left">
            <p className="text-sm sm:text-base">
              <span className="text-gray-400">Phone:</span> + 1235 2355 98
            </p>
          </div>
          <div className="p-6 sm:p-8 bg-white text-center sm:text-left">
            <p className="text-sm sm:text-base">
              <span className="text-gray-400">Email:</span> info@yoursite.com
            </p>
          </div>
          <div className="p-6 sm:p-8 bg-white text-center sm:text-left">
            <p className="text-sm sm:text-base">
              <span className="text-gray-400">Website:</span> yoursite.com
            </p>
          </div>
        </div>

        {/* Map + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 px-4 sm:px-8 md:px-16 pb-12 sm:pb-20">
          {/* Map Placeholder */}
          <div
            className="bg-zinc-200 flex flex-col items-center justify-center text-center p-6 sm:p-10 text-gray-500"
            data-aos="fade-up"
          >
            <FaCircleExclamation className="text-3xl sm:text-4xl mb-4" />
            <h1 className="text-lg sm:text-2xl md:text-3xl font-semibold mb-2">
              Sorry! Something went wrong.
            </h1>
            <p className="text-xs sm:text-sm md:text-base max-w-md">
              This page didn't load Google Maps correctly. See the JavaScript
              console for technical details.
            </p>
          </div>

          {/* Contact Form */}
          <div
            className="bg-white p-6 sm:p-10 md:p-12 shadow-md"
            data-aos="fade-up"
          >
            <form className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="border border-gray-300 focus:border-gray-500 p-3 w-full text-sm sm:text-base"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="border border-gray-300 focus:border-gray-500 p-3 w-full text-sm sm:text-base"
              />
              <input
                type="text"
                placeholder="Subject"
                className="border border-gray-300 focus:border-gray-500 p-3 w-full text-sm sm:text-base"
              />
              <textarea
                placeholder="Message"
                rows="5"
                className="border border-gray-300 focus:border-gray-500 p-3 w-full text-sm sm:text-base"
              ></textarea>

              <button
                type="submit"
                className="bg-[#82ae46] text-white px-6 py-3 rounded-full hover:bg-white hover:text-[#82ae46] border border-[#82ae46] transition text-sm sm:text-base self-start"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
