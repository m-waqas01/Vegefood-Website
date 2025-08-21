import React from "react";
import { FaInstagram, FaPhone, FaFacebookF, FaTwitter } from "react-icons/fa";
import { MdEmail, MdLocationPin } from "react-icons/md";
import { IoIosHeart, IoIosArrowUp } from "react-icons/io";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Footer = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // whether animation should happen only once
    });
  }, []);

  return (
    <div>
      {/* Subscription Section */}
      <div className="bg-stone-100 px-4 sm:px-6 py-10">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-10">
          {/* Left Text Section */}
          <div className="text-left max-w-md">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-gray-500 mt-2 text-sm sm:text-base">
              Get e-mail updates about our latest shops and special offers
            </p>
          </div>

          {/* Input & Button */}
          <div className="flex w-full max-w-md">
            <input
              type="email"
              placeholder="Enter Your Email"
              className="flex-1 p-2 sm:p-3 border border-gray-400 focus:outline-none text-sm sm:text-base"
            />
            <button className="bg-[#82ae46] text-white px-4 sm:px-6 py-2 sm:py-3 border border-gray-400 border-l-0 hover:bg-green-700 transition text-sm sm:text-base">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Arrow Up section */}
      <div className="flex justify-center items-center -mt-6 sm:-mt-7">
        <Link
          to="/"
          className="relative bg-[#82ae46] rounded-full w-10 h-10 sm:w-12 sm:h-12 flex justify-center items-center overflow-hidden shadow-md"
        >
          <IoIosArrowUp className="absolute text-white text-lg sm:text-2xl animate-smoothUp" />
        </Link>
      </div>

      {/* Menu Section */}
      <div className="mt-24 sm:mt-32 px-6 sm:px-10 lg:px-16">
        <div className="grid gap-10 sm:gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold">VegeFoods</h2>
            <p className="text-gray-500 mt-4 sm:mt-6 text-sm sm:text-base">
              Far far away, behind the word mountains, far from the countries
              Vokalia and Consonantia
            </p>
            <div
              className="flex gap-3 sm:gap-4 mt-8 sm:mt-10"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <Link to={"/"}>
                <FaTwitter className="bg-slate-100 rounded-full p-2 text-3xl sm:text-4xl text-black hover:bg-slate-200 transition" />
              </Link>
              <Link to={"/"}>
                <FaFacebookF className="bg-slate-100 rounded-full p-2 text-3xl sm:text-4xl text-black hover:bg-slate-200 transition" />
              </Link>
              <Link to={"/"}>
                <FaInstagram className="bg-slate-100 rounded-full p-2 text-3xl sm:text-4xl text-black hover:bg-slate-200 transition" />
              </Link>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h2 className="text-lg sm:text-xl font-semibold">Menu</h2>
            <ul className="flex flex-col gap-3 sm:gap-4 mt-4 sm:mt-6 text-sm sm:text-base">
              <li>
                <Link>Shop</Link>
              </li>
              <li>
                <Link>About</Link>
              </li>
              <li>
                <Link>Journal</Link>
              </li>
              <li>
                <Link>Contact us</Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h2 className="text-lg sm:text-xl font-semibold">Help</h2>
            <ul className="flex flex-col gap-3 sm:gap-4 mt-4 sm:mt-6 text-sm sm:text-base">
              <li>
                <Link>Shipping Information</Link>
              </li>
              <li>
                <Link>FAQs</Link>
              </li>
              <li>
                <Link>Returns & Exchange</Link>
              </li>
              <li>
                <Link>Contact</Link>
              </li>
              <li>
                <Link>Terms & Conditions</Link>
              </li>
              <li>
                <Link>Privacy Policy</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-lg sm:text-xl font-semibold">
              Have a Question ?
            </h2>
            <ul className="flex flex-col gap-4 mt-4 sm:mt-6 text-sm sm:text-base">
              <li className="flex items-start gap-3">
                <MdLocationPin className="text-lg sm:text-xl mt-1" />
                <span>
                  203 Fake St. Mountain View, San Francisco, California, USA
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-lg sm:text-xl" />
                <span>+2 392 3929 210</span>
              </li>
              <li className="flex items-center gap-3">
                <MdEmail className="text-lg sm:text-xl" />
                <span>info@yourdomain.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="flex flex-col md:flex-row items-center justify-center text-center gap-2 md:gap-4 py-6 px-4 mt-10 sm:mt-16 md:mt-20 mb-10 md:mb-20">
        <p className="flex flex-wrap items-center justify-center gap-1 text-gray-600 text-xs sm:text-sm md:text-base">
          Copyright ©2025 All rights reserved | This template is made with{" "}
          <IoIosHeart className="text-black inline-block" /> by{" "}
          <Link to={"/"} className="text-[#82ae46] hover:underline">
            Colorlib
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Footer;
