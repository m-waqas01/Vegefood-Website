import { useState, useEffect } from "react";
import React from "react";
import { Link } from "react-router-dom";
import { IoIosStarOutline } from "react-icons/io";
import { RxHamburgerMenu } from "react-icons/rx";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaHeart } from "react-icons/fa6";
import AOS from "aos";
import "aos/dist/aos.css";

const SingleProduct = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // whether animation should happen only once
    });
  }, []);

  const [count, setCount] = useState(1);

  const increment = () => setCount(count + 1);
  const decrement = () => count > 1 && setCount(count - 1);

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
                <span>Product</span>
              </li>
              <li>
                <span>Single Product</span>
              </li>
            </ul>
          </nav>
          <h1 className="text-2xl sm:text-2xl md:text-3xl text-white drop-shadow-lg mb-6 tracking-[0.3em] font-bold max-w-3xl">
            SingleProduct
          </h1>
        </div>
      </section>

      {/* Bell Pepper */}
      <section className="px-6 py-10">
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {/* Left - Image */}
          <div className="flex justify-center">
            <img
              src="/img/product-1.jpg"
              alt="Bell Pepper"
              className="w-full max-w-lg "
            />
          </div>

          {/* Right - Product Details */}
          <div className="space-y-6">
            <h1 className="text-3xl font-bold">Bell Pepper</h1>

            {/* Ratings */}
            <div className="flex flex-wrap items-center gap-4 text-gray-700 ">
              <p className="flex font-medium text-[#82ae46]">
                {" "}
                5.0{" "}
                <span className="flex ml-2 mt-1">
                  <IoIosStarOutline />
                  <IoIosStarOutline />
                  <IoIosStarOutline />
                  <IoIosStarOutline />
                  <IoIosStarOutline />
                </span>
              </p>
              <p>
                100 <span className="text-gray-400">Rating</span>
              </p>
              <p>
                500 <span className="text-gray-400">Sold</span>
              </p>
            </div>

            {/* Price */}
            <span className="text-2xl font-semibold">$120.00</span>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed pt-12">
              A small river named Duden flows by their place and supplies it
              with the necessary regelialia. It is a paradisematic country, in
              which roasted parts of sentences fly into your mouth. Text should
              turn around and return to its own, safe country. But nothing the
              copy said could convince her and so it didn’t take long until.
            </p>

            {/* Size Dropdown */}
            <div>
              <select
                name="dropdown"
                id="size"
                className="border border-gray-300 rounded-md p-2 px-6 w-48"
              >
                <option value="Small">Small</option>
                <option value="Medium">Medium</option>
                <option value="Large">Large</option>
                <option value="XL">Extra Large</option>
              </select>
            </div>

            {/* Counter */}
            <div className="flex gap-2">
              <div className=" text-center border  w-16 h-9 px-3 ">
                {/* Minus Button */}
                <button
                  onClick={decrement}
                  className=" rounded hover:bg-gray-200"
                >
                  <span className="text-xl text-gray-700">-</span>
                </button>
              </div>
              {/* Count */}

              <div className=" text-center border w-16 h-9 px-20">
                <span className="text-lg font-semibold">{count}</span>
              </div>

              {/* Plus Button */}
              <div className=" text-center border  w-16 h-9 px-3">
                <button
                  onClick={increment}
                  className=" rounded hover:bg-gray-200"
                >
                  <span className="text-xl text-gray-700">+</span>
                </button>
              </div>
            </div>
            {/* Availability */}
            <p className="">600 kg available</p>

            {/* Add to Cart Button */}
            <button className="bg-black text-white rounded-full px-6 py-3 font-semibold hover:bg-[#82ae46] transition">
              Add to Cart
            </button>
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section>
        <div
          className="mt-32 px-20 items-center text-center"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div>
            <p className="text-[#82ae46] font-serif text-2xl">Products</p>
            <h2 className="text-4xl tracking-wide font-bold pt-5">
              Related Products
            </h2>
            <p className="pt-5 text-gray-400">
              Far far away, behind the word mountains, far from the countries
              Vokalia and Consonantia
            </p>
          </div>
          {/* Card section */}
          <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-1 gap-6 pt-10 mb-32">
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
          </div>
        </div>
      </section>
    </>
  );
};

export default SingleProduct;
