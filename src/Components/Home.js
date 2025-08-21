import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { FaRegCircle } from "react-icons/fa";
import { RxHamburgerMenu } from "react-icons/rx";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaHeart } from "react-icons/fa6";
import DealOfTheDay from "./DealOfTheDay";
import Testimony from "./Testimony";
import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // whether animation should happen only once
    });
  }, []);

  const images = [
    "/img/bg_1.jpg",
    "/img/bg_2.jpg", // second slide
  ];

  const [current, setCurrent] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <>
      <section className="relative w-full min-h-screen overflow-hidden">
        {/* Slider images */}
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${img})` }}
          ></div>
        ))}

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/60"></div>

        {/* Content */}
        <div
          className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <h1 className="text-3xl font-mono sm:text-4xl md:text-6xl  text-white drop-shadow-lg mb-6 tracking-wide leading-tight ">
            We serve fresh vegetables & fruits
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-10 max-w-2xl uppercase">
            We deliver organic vegetables & fruits
          </p>
          <Link
            to={"/"}
            className="px-6 py-2 border-2 bg-[#82ae46] border-[#82ae46] text-white rounded-full hover:bg-transparent hover:text-[#82ae46] transition duration-300 ease-in-out text-lg"
          >
            View Details
          </Link>
        </div>
      </section>
      {/* Card Section */}
      <section>
        <div className="mt-32">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-8 text-center">
            {/* Card 1 */}
            <div
              className="flex flex-col items-center group"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="bg-[#e4b2d6] group-hover:bg-[#82ae46] rounded-full w-24 h-24 flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-105">
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <FaRegCircle className="absolute text-white w-full h-full" />
                  <img
                    src="/img/success.png"
                    alt="reward"
                    className="text-4xl w-10 text-white relative z-10"
                  />
                </div>
              </div>
              <h3 className="text-lg font-semibold transition-colors duration-300 group-hover:text-[#82ae46]">
                Free Shipping
              </h3>
              <span className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-[#82ae46]">
                On order over $100
              </span>
            </div>

            {/* Card 2 */}
            <div
              className="flex flex-col items-center group"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="bg-[#dcc698] group-hover:bg-[#82ae46] rounded-full w-24 h-24 flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-105">
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <FaRegCircle className="absolute text-white w-full h-full" />
                  <img
                    src="/img/vegetable.png"
                    alt="reward"
                    className="text-4xl w-10 text-white relative z-10"
                  />
                </div>
              </div>
              <h3 className="text-lg font-semibold transition-colors duration-300 group-hover:text-[#82ae46]">
                Always Fresh
              </h3>
              <span className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-[#82ae46]">
                Product well package
              </span>
            </div>

            {/* Card 3 */}
            <div
              className="flex flex-col items-center group"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="bg-[#a2d1e1] group-hover:bg-[#82ae46] rounded-full w-24 h-24 flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-105">
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <FaRegCircle className="absolute text-white w-full h-full" />
                  <img
                    src="/img/reward.png"
                    alt="reward"
                    className="text-4xl w-10 text-white relative z-10"
                  />
                </div>
              </div>
              <h3 className="text-lg font-semibold transition-colors duration-300 group-hover:text-[#82ae46]">
                Superior Quality
              </h3>
              <span className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-[#82ae46]">
                Quality Products
              </span>
            </div>

            {/* Card 4 */}
            <div
              className="flex flex-col items-center group"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="bg-[#dcd691] group-hover:bg-[#82ae46] rounded-full w-24 h-24 flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-105">
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <FaRegCircle className="absolute text-white w-full h-full" />
                  <img
                    src="/img/customer-service.png"
                    alt="reward"
                    className="text-4xl w-10 text-white relative z-10"
                  />
                </div>
              </div>
              <h3 className="text-lg font-semibold transition-colors duration-300 group-hover:text-[#82ae46]">
                Support
              </h3>
              <span className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-[#82ae46]">
                24/7 Support
              </span>
            </div>
          </div>
        </div>
      </section>
      {/* Gallery section */}
      <section>
        <div className="mt-32 px-20" data-aos="fade-up" data-aos-delay="100">
          <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-6">
            {/* Left side images */}
            <div className="flex flex-col gap-4">
              <div className="relative">
                <img
                  src="/img/category-1.jpg"
                  alt=""
                  className="w-full h-[250px] sm:h-[300px] object-cover "
                />
                {/* Discount badge */}
                <span className="absolute bottom-0  bg-[#82ae46] text-white px-3 py-1 text-sm font-bold">
                  Vegetables
                </span>
              </div>

              <div className="relative">
                <img
                  src="/img/category-2.jpg"
                  alt=""
                  className="w-full h-[250px] sm:h-[300px] object-cover "
                />
                {/* Discount badge */}
                <span className="absolute bottom-0 bg-[#82ae46] text-white px-3 py-1 text-sm font-bold">
                  Fruits
                </span>
              </div>
            </div>

            {/* Center section */}
            <div className="flex flex-col gap-4">
              {/* Text box (only on lg) */}
              <div className="hidden lg:flex items-center justify-center bg-[#f8f8f8] h-[300px] text-center p-6 rounded-lg">
                <div>
                  <h2 className="text-[#82ae46] text-2xl font-serif">
                    Vegetables
                  </h2>
                  <p className="py-2">Protect the health of every home</p>
                  <button className="px-6 py-2 border-2 bg-[#82ae46] border-[#82ae46] text-white rounded-full hover:bg-transparent hover:text-[#82ae46] transition duration-300 ease-in-out text-md">
                    Shop Now
                  </button>
                </div>
              </div>

              {/* Background image */}
              <div
                className="relative rounded-lg overflow-hidden"
                style={{
                  backgroundImage: 'url("/img/category.jpg")',
                  backgroundSize: "contain", // ✅ ensures the whole image is visible
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                  height: "300px",
                }}
              >
                {/* Text overlay for small screens */}
                <div className="lg:hidden absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white text-center p-6">
                  <h2 className="text-[#82ae46] text-2xl font-serif">
                    Vegetables
                  </h2>
                  <p className="py-2">Protect the health of every home</p>
                  <button className="px-6 py-2 border-2 bg-[#82ae46] border-[#82ae46] text-white rounded-full hover:bg-transparent hover:text-[#82ae46] transition duration-300 ease-in-out text-md">
                    Shop Now
                  </button>
                </div>
              </div>
            </div>

            {/* Right side images */}
            <div className="flex flex-col gap-4">
              <div className="relative">
                <img
                  src="/img/category-3.jpg"
                  alt=""
                  className="w-full h-[250px] sm:h-[300px] object-cover "
                />
                {/* Discount badge */}
                <span className="absolute bottom-0  bg-[#82ae46] text-white px-3 py-1 text-sm font-bold">
                  Juices
                </span>
              </div>

              <div className="relative">
                <img
                  src="/img/category-4.jpg"
                  alt=""
                  className="w-full h-[250px] sm:h-[300px] object-cover "
                />
                {/* Discount badge */}
                <span className="absolute bottom-0 bg-[#82ae46] text-white px-3 py-1 text-sm font-bold">
                  Dried
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div
          className="mt-32 px-20 items-center text-center"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div>
            <p className="text-[#82ae46] font-serif">Featured Products</p>
            <h2 className="text-2xl font-bold pt-4">Our Products</h2>
            <p className="pt-4 text-gray-400">
              Far far away, behind the word mountains, far from the countries
              Vokalia and Consonantia
            </p>
          </div>
          {/* Card section */}
          <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-1 gap-6 mt-8">
            <div className="bg-white relative overflow-hidden border border-gray-200 rounded-none transition-all duration-300 ease-in-out hover:shadow-lg group">
              {/* Discount badge (always visible) */}
              <span className="absolute top-2 left-2 bg-[#82ae46] text-white px-3 py-1 text-sm rounded">
                30%
              </span>

              {/* Image with transition */}
              <img
                src="/img/product-1.jpg"
                alt=""
                className="w-full transition-transform duration-500 ease-in-out group-hover:scale-105"
              />

              <h2 className="text-center font-semibold mt-3 uppercase">
                Bell Pepper
              </h2>

              {/* Price & Icons wrapper */}
              <div className="relative flex justify-center mb-4 mt-2 h-8">
                {/* Price (default visible, fades out on hover) */}
                <div className="absolute flex gap-3 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                  <p className="line-through text-gray-500">$120.00</p>
                  <p className="text-[#82ae46] font-bold">$80.00</p>
                </div>

                {/* Icons (hidden by default, fade in on hover) */}
                <div className="absolute hidden group-hover:flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <RxHamburgerMenu />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <MdOutlineShoppingCart />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <FaHeart />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-none transition-all duration-300 ease-in-out hover:shadow-lg group overflow-hidden">
              {/* Image with transition */}
              <img
                src="/img/product-2.jpg"
                alt=""
                className="w-full transition-transform duration-500 ease-in-out group-hover:scale-105"
              />

              <h2 className="text-center font-semibold mt-3 uppercase">
                Strawberry
              </h2>

              {/* Price & Icons */}
              <div className="flex justify-center gap-3 mb-4 mt-2">
                {/* Price (visible by default, hidden on hover) */}
                <p className="text-[#82ae46] font-bold group-hover:hidden transition-all duration-300">
                  $120.00
                </p>

                {/* Icons (hidden by default, visible on hover) */}
                <div className="hidden group-hover:flex gap-3 transition-all duration-300">
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <RxHamburgerMenu />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <MdOutlineShoppingCart />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <FaHeart />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-none transition-all duration-300 ease-in-out hover:shadow-lg group overflow-hidden">
              {/* Image with transition */}
              <img
                src="/img/product-3.jpg"
                alt=""
                className="w-full transition-transform duration-500 ease-in-out group-hover:scale-105"
              />

              <h2 className="text-center font-semibold mt-3 uppercase">
                Green Beans
              </h2>

              {/* Price & Icons */}
              <div className="flex justify-center gap-3 mb-4 mt-2">
                {/* Price (visible by default, hidden on hover) */}
                <p className="text-[#82ae46] font-bold group-hover:hidden transition-all duration-300">
                  $120.00
                </p>

                {/* Icons (hidden by default, visible on hover) */}
                <div className="hidden group-hover:flex gap-3 transition-all duration-300">
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <RxHamburgerMenu />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <MdOutlineShoppingCart />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <FaHeart />
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white border border-gray-200 rounded-none transition-all duration-300 ease-in-out hover:shadow-lg group overflow-hidden">
              {/* Image with transition */}
              <img
                src="/img/product-4.jpg"
                alt=""
                className="w-full transition-transform duration-500 ease-in-out group-hover:scale-105"
              />

              <h2 className="text-center font-semibold mt-3 uppercase">
                Purple Cabbage
              </h2>

              {/* Price & Icons */}
              <div className="flex justify-center gap-3 mb-4 mt-2">
                {/* Price (visible by default, hidden on hover) */}
                <p className="text-[#82ae46] font-bold group-hover:hidden transition-all duration-300">
                  $120.00
                </p>

                {/* Icons (hidden by default, visible on hover) */}
                <div className="hidden group-hover:flex gap-3 transition-all duration-300">
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <RxHamburgerMenu />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <MdOutlineShoppingCart />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <FaHeart />
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white relative overflow-hidden border border-gray-200 rounded-none transition-all duration-300 ease-in-out hover:shadow-lg group">
              {/* Discount badge (always visible) */}
              <span className="absolute top-2 left-2 bg-[#82ae46] text-white px-3 py-1 text-sm rounded">
                30%
              </span>

              {/* Image with transition */}
              <img
                src="/img/product-5.jpg"
                alt=""
                className="w-full transition-transform duration-500 ease-in-out group-hover:scale-105"
              />

              <h2 className="text-center font-semibold mt-3 uppercase">
                Tomato
              </h2>

              {/* Price & Icons wrapper */}
              <div className="relative flex justify-center mb-4 mt-2 h-8">
                {/* Price (default visible, fades out on hover) */}
                <div className="absolute flex gap-3 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                  <p className="line-through text-gray-500">$120.00</p>
                  <p className="text-[#82ae46] font-bold">$80.00</p>
                </div>

                {/* Icons (hidden by default, fade in on hover) */}
                <div className="hidden group-hover:flex gap-3 transition-all duration-300">
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <RxHamburgerMenu />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <MdOutlineShoppingCart />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <FaHeart />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-none transition-all duration-300 ease-in-out hover:shadow-lg group overflow-hidden">
              {/* Image with transition */}
              <img
                src="/img/product-6.jpg"
                alt=""
                className="w-full transition-transform duration-500 ease-in-out group-hover:scale-105"
              />

              <h2 className="text-center font-semibold mt-3 uppercase">
                Brocolli
              </h2>

              {/* Price & Icons */}
              <div className="flex justify-center gap-3 mb-4 mt-2">
                {/* Price (visible by default, hidden on hover) */}
                <p className="text-[#82ae46] font-bold group-hover:hidden transition-all duration-300">
                  $120.00
                </p>

                {/* Icons (hidden by default, visible on hover) */}
                <div className="hidden group-hover:flex gap-3 transition-all duration-300">
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <RxHamburgerMenu />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <MdOutlineShoppingCart />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <FaHeart />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-none transition-all duration-300 ease-in-out hover:shadow-lg group overflow-hidden">
              {/* Image with transition */}
              <img
                src="/img/product-7.jpg"
                alt=""
                className="w-full transition-transform duration-500 ease-in-out group-hover:scale-105"
              />

              <h2 className="text-center font-semibold mt-3 uppercase">
                Carrots
              </h2>

              {/* Price & Icons */}
              <div className="flex justify-center gap-3 mb-4 mt-2">
                {/* Price (visible by default, hidden on hover) */}
                <p className="text-[#82ae46] font-bold group-hover:hidden transition-all duration-300">
                  $120.00
                </p>

                {/* Icons (hidden by default, visible on hover) */}
                <div className="hidden group-hover:flex gap-3 transition-all duration-300">
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <RxHamburgerMenu />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <MdOutlineShoppingCart />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <FaHeart />
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white border border-gray-200 rounded-none transition-all duration-300 ease-in-out hover:shadow-lg group overflow-hidden">
              {/* Image with transition */}
              <img
                src="/img/product-8.jpg"
                alt=""
                className="w-full transition-transform duration-500 ease-in-out group-hover:scale-105"
              />

              <h2 className="text-center font-semibold mt-3 uppercase">
                Fruit Juice
              </h2>

              {/* Price & Icons */}
              <div className="flex justify-center gap-3 mb-4 mt-2">
                {/* Price (visible by default, hidden on hover) */}
                <p className="text-[#82ae46] font-bold group-hover:hidden transition-all duration-300">
                  $120.00
                </p>

                {/* Icons (hidden by default, visible on hover) */}
                <div className="hidden group-hover:flex gap-3 transition-all duration-300">
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <RxHamburgerMenu />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <MdOutlineShoppingCart />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition">
                    <FaHeart />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deal section */}
      <section className="mt-32 ">
        <DealOfTheDay />
      </section>
      <section>
        <Testimony />
      </section>
      {/* Partner Section */}
      <section className="border-t border-gray-300 mt-32 ">
        <div
          className="flex justify-center gap-20 flex-wrap mt-32 mb-20"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <img
            src="/img/partner-1.png"
            alt="Partner 1"
            className="h-16  object-contain"
          />
          <img
            src="/img/partner-2.png"
            alt="Partner 2"
            className="h-16 object-contain"
          />
          <img
            src="/img/partner-3.png"
            alt="Partner 3"
            className="h-20 object-contain"
          />
          <img
            src="/img/partner-4.png"
            alt="Partner 4"
            className="h-16 object-contain"
          />
          <img
            src="/img/partner-5.png"
            alt="Partner 5"
            className="h-16 object-contain"
          />
        </div>
      </section>
    </>
  );
};

export default Home;
