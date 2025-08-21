import React from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const Checkout = () => {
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
                <span>Checkout</span>
              </li>
            </ul>
          </nav>
          <h1 className="text-2xl sm:text-2xl md:text-3xl text-white drop-shadow-lg mb-6 tracking-[0.3em] font-bold max-w-3xl">
            Checkout
          </h1>
        </div>
      </section>

      {/* Billing Detail */}
      <section>
        <div
          className="grid lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 p-16 mt-16 gap-80"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div>
            <h1 className="text-3xl">Billing Details</h1>
            <div className="flex gap-6 mt-6">
              {/* First Name */}
              <div className="flex flex-col">
                <label className="text-gray-700 mb-1">First Name</label>
                <input
                  type="text"
                  className="w-80 h-14 border border-gray-300 p-2 text-gray-400 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                />
              </div>

              {/* Last Name */}
              <div className="flex flex-col">
                <label className="text-gray-700 mb-1">Last Name</label>
                <input
                  type="text"
                  className="w-80 h-14 border border-gray-300 p-2 text-gray-400 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <div className="flex flex-col mt-6">
                <label className="text-gray-700 mb-1">State/Country</label>
                <select
                  name="country"
                  className="w-[665px] h-14 border border-gray-300 p-2 text-gray-400 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                >
                  <option value="active">France</option>
                  <option value="active">Itally</option>
                  <option value="active">Philippines</option>
                  <option value="active">South Korea</option>
                  <option value="active">Hongkong</option>
                  <option value="active">Japan</option>
                </select>
              </div>
            </div>
            <div className="flex gap-6 mt-6">
              <div className="flex flex-col">
                <label className="text-gray-700 mb-1">Street Address</label>
                <input
                  type="text"
                  placeholder="House number and Street name"
                  className="w-80 h-14 border border-gray-300 p-2 text-gray-400 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                />
              </div>

              <div className="flex flex-col">
                <input
                  type="text"
                  placeholder="Appatment,suite,unit etc (optional)"
                  className="w-80 h-14 mt-7 border border-gray-300 p-2 text-gray-400 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                />
              </div>
            </div>
            <div className="flex gap-6 mt-6">
              <div className="flex flex-col">
                <label className="text-gray-700 mb-1">Town/ City</label>
                <input
                  type="text"
                  className="w-80 h-14 border border-gray-300 p-2 text-gray-400 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-gray-700 mb-1">Postcode/ZIP*</label>
                <input
                  type="text"
                  className="w-80 h-14 border border-gray-300 p-2 text-gray-400 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                />
              </div>
            </div>
            <div className="flex gap-6 mt-6">
              <div className="flex flex-col">
                <label className="text-gray-700 mb-1">Phone</label>
                <input
                  type="text"
                  className="w-80 h-14 border border-gray-300 p-2 text-gray-400 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-gray-700 mb-1">Email Address</label>
                <input
                  type="text"
                  className="w-80 h-14 border border-gray-300 p-2 text-gray-400 focus:border-[#82ae46] focus:ring-0 focus:outline-none"
                />
              </div>
            </div>
            {/* Radio buttons */}
            <div className="flex gap-8 mt-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="option"
                  value="account"
                  className="text-[#82ae46]"
                />
                Create an Account?
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="option"
                  value="address"
                  className="text-[#82ae46]"
                />
                Ship to different address
              </label>
            </div>
          </div>

          {/* Card 2 */}
          <div>
            <div
              className="border border-gray-200 p-4 mb-6 w-96 mt-16"
              data-aos="fade-up"
              data-aos-delay="100"
            >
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

            {/* Card 3 */}
            <div>
              <div
                className="border border-gray-200 p-4 mb-6 w-96 mt-16"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <h1 className="text-2xl mt-4">Payment Method</h1>

                <div className="mt-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="option"
                      value="account"
                      className="text-[#82ae46]"
                    />
                    Direct Bank Tranfer
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer pt-4">
                    <input
                      type="radio"
                      name="option"
                      value="address"
                      className="text-[#82ae46]"
                    />
                    Check Payment
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer pt-4">
                    <input
                      type="radio"
                      name="option"
                      value="address"
                      className="text-[#82ae46]"
                    />
                    Paypal
                  </label>
                  {/* Checkbox */}
                  <label className="flex items-center gap-2 cursor-pointer pt-4">
                    <input
                      type="checkbox"
                      name="newsletter"
                      className="text-[#82ae46] focus:ring-[#82ae46] -mt-5"
                    />
                    I have read and accept the terms and conditions
                  </label>
                  <button className="bg-[#82ae46] p-2 rounded-full text-white hover:text-[#82ae46] hover:bg-white border border-[#82ae46] w-80 h-12 text-center font-semibold mt-6">
                    Place an Order
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Checkout;
