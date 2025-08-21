import React from "react";
import { useEffect } from "react";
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
                <span>Contact Us</span>
              </li>
            </ul>
          </nav>
          <h1 className="text-2xl sm:text-2xl md:text-3xl text-white drop-shadow-lg mb-6 tracking-[0.3em] font-bold max-w-3xl">
            Contact Us
          </h1>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-[#F8F5E6]">
        <div
          className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-8 p-16 pt-24"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {/* Card 1 */}
          <div className="p-12 bg-white">
            <p className="text-gray-400">
              Address: 198 West 21th Street, Suite 721 New York NY 10016
            </p>
          </div>
          {/* Card 2 */}
          <div className="p-12 bg-white">
            <p>
              <span className="text-gray-400">Phone:</span> + 1235 2355 98
            </p>
          </div>
          {/* Card 3 */}
          <div className="p-12 bg-white">
            <p>
              <span className="text-gray-400">Email:</span>
              info@yoursite.com
            </p>
          </div>
          {/* Card 4 */}
          <div className="p-12 bg-white">
            <p>
              <span className="text-gray-400">Website</span> yoursite.com
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 gap-8 p-10 pb-24">
          {/* Left Side */}
          <div
            className="bg-zinc-200 flex flex-col items-center justify-center  text-xl text-gray-500 text-center"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <FaCircleExclamation className="text-4xl mb-4" />
            <h1 className="mb-2 text-3xl">Sorry! Something went wrong.</h1>
            <p className="text-sm px-8 py-6">
              This page didn't load Google Maps correctly. See the JavaScript
              console for technical details.
            </p>
          </div>

          {/* Right Side (Form) */}
          <div
            className="bg-white p-12 shadow-md"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <form className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="border border-gray-300 focus:border-gray-500   p-3 w-full"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="border border-gray-300 focus:border-gray-500   p-3 w-full"
              />

              <input
                type="text"
                placeholder="Subject"
                className="border border-gray-300 focus:border-gray-500   p-3 w-full"
              />

              <textarea
                placeholder="Message"
                rows="5"
                className="border border-gray-300 focus:border-gray-500  p-3 w-full"
              ></textarea>

              <button
                type="submit"
                className="bg-[#82ae46] text-white px-6 py-3 rounded-full hover:bg-white hover:text-[#82ae46] border border-[#82ae46] transition w-fit"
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
