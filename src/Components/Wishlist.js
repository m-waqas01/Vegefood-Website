import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { IoIosClose } from "react-icons/io";
import { BiSolidLeftArrow, BiSolidRightArrow } from "react-icons/bi";
import AOS from "aos";
import "aos/dist/aos.css";

const products = [
  { name: "Bell Pepper", img: "/img/product-1.jpg", price: 4.9 },
  { name: "Tomato", img: "/img/product-2.jpg", price: 3.5 },
  { name: "Cabbage", img: "/img/product-3.jpg", price: 2.8 },
  { name: "Carrot", img: "/img/product-4.jpg", price: 5.2 },
  { name: "Broccoli", img: "/img/product-5.jpg", price: 6.0 },
  { name: "Onion", img: "/img/product-6.jpg", price: 1.9 },
];

/*  Wishlist Row Component */
const WishlistRow = ({ product }) => (
  <div className="flex flex-col md:flex-row items-center md:gap-6 gap-4 p-6 border-b border-gray-200">
    {/* Remove Button */}
    <button className="flex justify-center items-center w-10 h-10 border border-gray-400 rounded-sm hover:bg-red-500 hover:text-white self-start md:self-center">
      <IoIosClose className="text-xl" />
    </button>

    {/* Product Image */}
    <img
      src={product.img}
      alt={product.name}
      className="w-24 h-24 object-cover md:ml-12"
    />

    {/* Description */}
    <div className="text-center md:text-left md:w-80">
      <h2 className="font-semibold">{product.name}</h2>
      <p className="text-gray-400 text-sm">
        Far far away, behind the word mountains, far from the countries
      </p>
    </div>

    {/* Spacer */}
    <div className="hidden md:flex flex-1"></div>

    {/* Price / Quantity / Total */}
    <div className="flex flex-col md:flex-row gap-2 md:gap-0 w-full md:w-auto justify-between text-center md:text-left">
      <p className="md:w-32">${product.price.toFixed(2)}</p>
      <p className="md:w-32">1</p>
      <p className="md:w-32">${product.price.toFixed(2)}</p>
    </div>
  </div>
);

const Wishlist = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full min-h-[50vh] sm:min-h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/img/bg_1.jpg)" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/60"></div>

        <div
          className="relative z-10 flex flex-col items-center justify-center min-h-[50vh] sm:min-h-screen px-4 text-center uppercase"
          data-aos="fade-up"
        >
          <nav>
            <ul className="text-white flex gap-2 tracking-[0.3em]">
              <li>
                <Link to={"/"}>Home</Link>
              </li>
              <li>
                <span>Wishlist</span>
              </li>
            </ul>
          </nav>
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white drop-shadow-lg mb-6 tracking-[0.3em] font-bold max-w-3xl">
            My Wishlist
          </h1>
        </div>
      </section>

      {/* Wishlist Section */}
      <section className="p-4 sm:p-8 lg:p-12" data-aos="fade-up">
        {/* Scrollable wrapper on small screens */}
        <div className="overflow-x-auto">
          <div className="min-w-full lg:min-w-full">
            {/* Table Header */}
            <div className="md:flex bg-[#82ae46] text-white font-semibold py-4 px-6">
              <div className="w-12"></div>
              <div className="w-40 ml-12">Product</div>
              <div className="w-80 text-center">Description</div>
              <div className="flex-1"></div>
              <div className="w-32 text-center">Price</div>
              <div className="w-32 text-center">Quantity</div>
              <div className="w-32 text-center">Total</div>
            </div>

            {/* Product Rows */}
            {products.map((product, i) => (
              <WishlistRow key={i} product={product} />
            ))}
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="flex justify-between items-center border-t mt-6 bg-gray-50 p-4 md:p-6 mb-16">
          <BiSolidLeftArrow className="text-gray-400 cursor-pointer hover:text-[#82ae46]" />
          <BiSolidRightArrow className="text-gray-400 cursor-pointer hover:text-[#82ae46]" />
        </div>
      </section>
    </>
  );
};

export default Wishlist;
