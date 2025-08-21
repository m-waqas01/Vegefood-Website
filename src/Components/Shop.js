import React from "react";
import Hero from "./Hero";
import { Link } from "react-router-dom";
import { RxHamburgerMenu } from "react-icons/rx";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaHeart } from "react-icons/fa6";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Shop = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // whether animation should happen only once
    });
  }, []);
  return (
    <>
      <section>
        <Hero />
      </section>

      {/* Products Section */}
      <section className="px-4 sm:px-6 lg:px-12">
        <div>
          {/* Category Tabs */}
          <ul className="flex flex-wrap gap-4 sm:gap-6 md:gap-10 font-semibold justify-center mt-10 mb-10 text-sm sm:text-base">
            <li>
              <Link
                to={"/shop"}
                className="bg-[#82ae46] rounded-sm text-white px-3 py-1 hover:bg-[#6f9d3c] transition"
              >
                All
              </Link>
            </li>
            <li>
              <Link to={"/shop"} className="text-[#82ae46] hover:underline">
                Vegetables
              </Link>
            </li>
            <li>
              <Link to={"/shop"} className="text-[#82ae46] hover:underline">
                Fruits
              </Link>
            </li>
            <li>
              <Link to={"/shop"} className="text-[#82ae46] hover:underline">
                Juice
              </Link>
            </li>
            <li>
              <Link to={"/shop"} className="text-[#82ae46] hover:underline">
                Dried
              </Link>
            </li>
          </ul>

          {/* Products Grid */}
          <div
            className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-8 mb-16"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {/* Product Card Example */}
            <div className="bg-white relative overflow-hidden border border-gray-200 rounded-md transition-all duration-300 ease-in-out hover:shadow-lg group">
              {/* Discount badge */}
              <span className="absolute top-2 left-2 bg-[#82ae46] text-white px-2 sm:px-3 py-0.5 sm:py-1 text-xs sm:text-sm rounded">
                30%
              </span>

              {/* Product Image */}
              <img
                src="/img/product-1.jpg"
                alt="Bell Pepper"
                className="w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
              />

              {/* Title */}
              <h2 className="text-center font-semibold mt-3 uppercase text-sm sm:text-base">
                Bell Pepper
              </h2>

              {/* Price & Icons */}
              <div className="relative flex justify-center mb-4 mt-2 h-8">
                {/* Price (visible by default, fades on hover) */}
                <div className="absolute flex gap-2 sm:gap-3 opacity-100 group-hover:opacity-0 transition-opacity duration-300 text-sm sm:text-base">
                  <p className="line-through text-gray-500">$120.00</p>
                  <p className="text-[#82ae46] font-bold">$80.00</p>
                </div>

                {/* Icons (fade in on hover) */}
                <div className="absolute hidden group-hover:flex gap-2 sm:gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition text-xs sm:text-sm">
                    <RxHamburgerMenu />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition text-xs sm:text-sm">
                    <MdOutlineShoppingCart />
                  </div>
                  <div className="bg-[#82ae46] p-2 rounded-full text-white cursor-pointer hover:bg-[#6f9d3c] transition text-xs sm:text-sm">
                    <FaHeart />
                  </div>
                </div>
              </div>
            </div>

            {/*  Repeat other products (you already have them) with same structure */}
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

            {/* Row 2 */}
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
            {/* Row 3 */}

            <div className="bg-white relative overflow-hidden border border-gray-200 rounded-none transition-all duration-300 ease-in-out hover:shadow-lg group">
              {/* Discount badge (always visible) */}
              <span className="absolute top-2 left-2 bg-[#82ae46] text-white px-3 py-1 text-sm rounded">
                30%
              </span>

              {/* Image with transition */}
              <img
                src="/img/product-9.jpg"
                alt=""
                className="w-full transition-transform duration-500 ease-in-out group-hover:scale-105"
              />

              <h2 className="text-center font-semibold mt-3 uppercase">
                Onion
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
                src="/img/product-10.jpg"
                alt=""
                className="w-full transition-transform duration-500 ease-in-out group-hover:scale-105"
              />

              <h2 className="text-center font-semibold mt-3 uppercase">
                Apple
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
                src="/img/product-11.jpg"
                alt=""
                className="w-full transition-transform duration-500 ease-in-out group-hover:scale-105"
              />

              <h2 className="text-center font-semibold mt-3 uppercase">
                Garlic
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
                src="/img/product-12.jpg"
                alt=""
                className="w-full transition-transform duration-500 ease-in-out group-hover:scale-105"
              />

              <h2 className="text-center font-semibold mt-3 uppercase">
                Chili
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

      {/* Pagination */}
      <section className="px-4 sm:px-6 lg:px-12">
        <ul className="flex gap-2 sm:gap-3 justify-center mb-16 text-sm sm:text-base">
          <span className="border border-gray-400 rounded-full w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center cursor-pointer hover:bg-gray-200">
            <FaAngleLeft />
          </span>
          {[1, 2, 3, 4, 5].map((num) => (
            <li
              key={num}
              className={`border border-gray-400 rounded-full w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center cursor-pointer ${
                num === 1 ? "bg-[#82ae46] text-white" : "hover:bg-gray-200"
              }`}
            >
              {num}
            </li>
          ))}
          <span className="border border-gray-400 rounded-full w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center cursor-pointer hover:bg-gray-200">
            <FaAngleRight />
          </span>
        </ul>
      </section>
    </>
  );
};

export default Shop;
