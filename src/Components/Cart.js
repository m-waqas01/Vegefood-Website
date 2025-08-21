import React from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { IoIosClose } from "react-icons/io";
import { BiSolidLeftArrow, BiSolidRightArrow } from "react-icons/bi";
import AOS from "aos";
import "aos/dist/aos.css";

const Cart = () => {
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
                <span>Cart</span>
              </li>
            </ul>
          </nav>
          <h1 className="text-2xl sm:text-2xl md:text-3xl text-white drop-shadow-lg mb-6 tracking-[0.3em] font-bold max-w-3xl">
            My Cart
          </h1>
        </div>
      </section>

      {/* Wishlist Section */}
      <section className="p-12" data-aos="fade-up" data-aos-delay="100">
        {/* Header */}
        <div className="flex bg-[#82ae46] text-white font-semibold py-4 px-10 space-x-10">
          <div className="w-12"></div> {/* Empty space for remove button */}
          <div className="w-40 ml-12"></div>
          <div className="w-80 text-center">Product Name</div>
          <div className="flex-1"></div> {/* Spacer to push right side */}
          <div className="w-32 text-center">Price</div>
          <div className="w-32 text-center">Quantity</div>
          <div className="w-32 text-center">Total</div>
        </div>

        {/* Product Row */}
        {[
          { name: "Bell Pepper", img: "/img/product-1.jpg", price: 4.9 },
          { name: "Tomato", img: "/img/product-2.jpg", price: 3.5 },
          { name: "Cabbage", img: "/img/product-3.jpg", price: 2.8 },
          { name: "Carrot", img: "/img/product-4.jpg", price: 5.2 },
          { name: "Broccoli", img: "/img/product-5.jpg", price: 6.0 },
          { name: "Onion", img: "/img/product-6.jpg", price: 1.9 },
        ].map((product, i) => (
          <div
            key={i}
            className="flex items-center gap-6 p-6 border-b border-gray-200"
          >
            {/* Remove Button */}
            <div className="flex justify-center items-center w-10 h-12 border border-gray-400 rounded-sm cursor-pointer hover:bg-red-500 hover:text-white">
              <IoIosClose className="text-xl" />
            </div>

            {/* Product Image */}
            <img
              src={product.img}
              alt={product.name}
              className="w-24 h-24 object-cover ml-12"
            />

            {/* Description */}
            <div className="w-80 text-center">
              <h2 className="font-semibold">{product.name}</h2>
              <p className="text-gray-400 text-sm">
                Far far away, behind the word mountains, far from the countries
              </p>
            </div>

            {/* Spacer to push right side */}
            <div className="flex-1"></div>

            {/* Price */}
            <p className="w-32 text-center">${product.price.toFixed(2)}</p>

            {/* Quantity */}
            <p className="w-32 text-center">1</p>

            {/* Total */}
            <p className="w-32 text-center">${product.price.toFixed(2)}</p>
          </div>
        ))}
        {/* Bottom Navigation Bar */}
        <div className="flex justify-between items-center border-t mt-6 bg-gray-50 mb-16">
          <BiSolidLeftArrow className=" text-gray-400 cursor-pointer hover:text-[#82ae46]" />
          <BiSolidRightArrow className=" text-gray-400 cursor-pointer hover:text-[#82ae46]" />
        </div>
      </section>

      {/* Cards Section */}
      <section>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-6 mb-32 p-16">
          {/* Card 1 */}
          <div data-aos="fade-up" data-aos-delay="100">
            <div className="border border-gray-200 p-4 mb-6">
              <h1 className="text-2xl mt-4">Coupon code</h1>
              <p className="text-gray-400 mt-4">
                Enter your coupon code if you have one
              </p>
              <h2 className="font-semibold mt-4">Coupon code</h2>
              <input
                type="text"
                className="w-52 h-14 border border-gray-100 p-2 mt-4 mb-6"
              />
            </div>
            <Link
              to={"/"}
              className="px-6 py-3 border-2 bg-[#82ae46] border-[#82ae46] text-white rounded-full hover:bg-transparent hover:text-[#82ae46] transition duration-300 ease-in-out text-lg"
            >
              Apply Coupon
            </Link>
          </div>

          {/* Card 2 */}
          <div data-aos="fade-up" data-aos-delay="100">
            <div className="border border-gray-200 p-4 mb-6">
              <h1 className="text-2xl mt-4">Estimate shipping and tax</h1>
              <p className="text-gray-400 mt-4">
                Enter your coupon code if you have one
              </p>
              <h2 className="font-semibold mt-4">Country</h2>
              <input
                type="text"
                className="w-52 h-14 border border-gray-100 p-2 mt-4 mb-6"
              />
              <h2 className="font-semibold mt-4">State/Province</h2>
              <input
                type="text"
                className="w-52 h-14 border border-gray-100 p-2 mt-4 mb-6"
              />
              <h2 className="font-semibold mt-4">Zip/Postal Code</h2>
              <input
                type="text"
                className="w-52 h-14 border border-gray-100 p-2 mt-4 mb-6"
              />
            </div>
            <Link
              to={"/"}
              className="px-6 py-3 border-2 bg-[#82ae46] border-[#82ae46] text-white rounded-full hover:bg-transparent hover:text-[#82ae46] transition duration-300 ease-in-out text-lg"
            >
              Estimate
            </Link>
          </div>

          {/* Card 3 */}
          <div data-aos="fade-up" data-aos-delay="100">
            <div className="border border-gray-200 p-4 mb-6">
              <h1 className="text-2xl mt-4">Cart Total</h1>

              <div className="flex gap-40 text-gray-400 py-4">
                <span>Subtotal</span>
                <span>$20.60</span>
              </div>
              <div className="flex gap-40 text-gray-400 py-4">
                <span>Delivery</span>
                <span>$0.00</span>
              </div>
              <div className="flex gap-40 text-gray-400 py-4">
                <span>Discount</span>
                <span>$3.00</span>
              </div>
              <hr className="border-t border-gray-300 my-2" />
              <div className="flex gap-48 text-gray-400 py-4">
                <span>Total</span>
                <span className="text-black font-semibold">$17.00</span>
              </div>
            </div>
            <Link
              to={"/"}
              className="px-6 py-3 border-2 bg-[#82ae46] border-[#82ae46] text-white rounded-full hover:bg-transparent hover:text-[#82ae46] transition duration-300 ease-in-out text-lg"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Cart;
