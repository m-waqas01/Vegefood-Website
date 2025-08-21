import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const Checkout = () => {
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
                <span>Checkout</span>
              </li>
            </ul>
          </nav>
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white drop-shadow-lg mb-6 tracking-[0.3em] font-bold max-w-3xl">
            Checkout
          </h1>
        </div>
      </section>

      {/* Checkout Section */}
      <section className="px-4 sm:px-8 lg:px-16 py-12">
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16"
          data-aos="fade-up"
        >
          {/* Billing Details */}
          <div>
            <h1 className="text-2xl font-semibold">Billing Details</h1>

            {/* First / Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
              <div className="flex flex-col">
                <label className="text-gray-700 mb-1">First Name</label>
                <input
                  type="text"
                  className="w-full h-12 border border-gray-300 px-3 text-gray-600 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-gray-700 mb-1">Last Name</label>
                <input
                  type="text"
                  className="w-full h-12 border border-gray-300 px-3 text-gray-600 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                />
              </div>
            </div>

            {/* Country */}
            <div className="flex flex-col mt-6">
              <label className="text-gray-700 mb-1">State/Country</label>
              <select
                name="country"
                className="w-full h-12 border border-gray-300 px-3 text-gray-600 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
              >
                <option>France</option>
                <option>Italy</option>
                <option>Philippines</option>
                <option>South Korea</option>
                <option>Hong Kong</option>
                <option>Japan</option>
              </select>
            </div>

            {/* Address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
              <div className="flex flex-col">
                <label className="text-gray-700 mb-1">Street Address</label>
                <input
                  type="text"
                  placeholder="House number and street name"
                  className="w-full h-12 border border-gray-300 px-3 text-gray-600 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-gray-700 mb-1 invisible">.</label>
                <input
                  type="text"
                  placeholder="Apartment, suite, unit etc (optional)"
                  className="w-full h-12 border border-gray-300 px-3 text-gray-600 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                />
              </div>
            </div>

            {/* City & Zip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
              <div className="flex flex-col">
                <label className="text-gray-700 mb-1">Town/City</label>
                <input
                  type="text"
                  className="w-full h-12 border border-gray-300 px-3 text-gray-600 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-gray-700 mb-1">Postcode/ZIP*</label>
                <input
                  type="text"
                  className="w-full h-12 border border-gray-300 px-3 text-gray-600 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                />
              </div>
            </div>

            {/* Phone & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
              <div className="flex flex-col">
                <label className="text-gray-700 mb-1">Phone</label>
                <input
                  type="text"
                  className="w-full h-12 border border-gray-300 px-3 text-gray-600 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  className="w-full h-12 border border-gray-300 px-3 text-gray-600 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                />
              </div>
            </div>

            {/* Options */}
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="option" value="account" />
                Create an Account?
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="option" value="address" />
                Ship to different address
              </label>
            </div>
          </div>

          {/* Cart Summary & Payment */}
          <div className="space-y-8">
            {/* Cart Total */}
            <div
              className="border border-gray-200 p-6 rounded-lg shadow-sm"
              data-aos="fade-up"
            >
              <h2 className="text-xl font-semibold mb-4">Cart Total</h2>
              <div className="flex justify-between text-gray-600 py-2">
                <span>Subtotal</span>
                <span>$20.60</span>
              </div>
              <div className="flex justify-between text-gray-600 py-2">
                <span>Delivery</span>
                <span>$0.00</span>
              </div>
              <div className="flex justify-between text-gray-600 py-2">
                <span>Discount</span>
                <span>$3.00</span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between font-semibold text-lg py-2">
                <span>Total</span>
                <span>$17.00</span>
              </div>
            </div>

            {/* Payment Method */}
            <div
              className="border border-gray-200 p-6 rounded-lg shadow-sm"
              data-aos="fade-up"
            >
              <h2 className="text-xl font-semibold mb-4">Payment Method</h2>
              <div className="space-y-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="payment" value="bank" />
                  Direct Bank Transfer
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="payment" value="check" />
                  Check Payment
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="payment" value="paypal" />
                  Paypal
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="terms" />I have read and accept
                  the terms and conditions
                </label>
              </div>
              <button className="mt-6 w-full bg-[#82ae46] hover:bg-white hover:text-[#82ae46] border border-[#82ae46] text-white font-semibold py-3 rounded-full transition">
                Place an Order
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Checkout;
