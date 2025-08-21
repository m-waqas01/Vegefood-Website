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

/* Wishlist Row */
const WishlistRow = ({ product }) => (
  <div className="flex items-center gap-6 p-6 border-b border-gray-200 min-w-[900px]">
    {/* Remove Button */}
    <button className="flex justify-center items-center w-10 h-10 border border-gray-400 rounded-sm hover:bg-red-500 hover:text-white">
      <IoIosClose className="text-xl" />
    </button>

    {/* Product Image */}
    <img
      src={product.img}
      alt={product.name}
      className="w-24 h-24 object-cover ml-4"
    />

    {/* Description */}
    <div className="w-80">
      <h2 className="font-semibold">{product.name}</h2>
      <p className="text-gray-400 text-sm">
        Far far away, behind the word mountains, far from the countries
      </p>
    </div>

    <div className="flex-1"></div>

    {/* Price / Quantity / Total */}
    <p className="w-32 text-center">${product.price.toFixed(2)}</p>
    <p className="w-32 text-center">1</p>
    <p className="w-32 text-center">${product.price.toFixed(2)}</p>
  </div>
);

const Cart = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <>
      {/* Hero section */}
      <section className="relative w-full min-h-[50vh] md:min-h-screen overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/img/bg_1.jpg)" }}
        ></div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/60"></div>

        {/* Content */}
        <div
          className="relative z-10 flex flex-col items-center justify-center min-h-[50vh] md:min-h-screen px-4 text-center uppercase"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <nav>
            <ul className="text-white flex flex-wrap gap-2 tracking-[0.3em] text-sm md:text-base">
              <li>
                <Link to={"/"}>Home</Link>
              </li>
              <li>
                <span>Cart</span>
              </li>
            </ul>
          </nav>
          <h1 className="text-xl sm:text-2xl md:text-3xl text-white drop-shadow-lg mb-6 tracking-[0.2em] font-bold max-w-3xl">
            My Cart
          </h1>
        </div>
      </section>

      {/* Wishlist Section */}
      <section className="p-4 sm:p-8 lg:p-12" data-aos="fade-up">
        {/* Scrollable wrapper */}
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            {/* Table Header */}
            <div className="flex bg-[#82ae46] text-white font-semibold py-4 px-6 min-w-[900px]">
              <div className="w-12"></div>
              <div className="w-40 ml-4">Product</div>
              <div className="w-80">Description</div>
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

      {/* Cards Section */}
      <section>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-6 mb-32 p-4 sm:p-8 md:p-16">
          {/* Card 1 */}
          <div data-aos="fade-up" data-aos-delay="100">
            <div className="border border-gray-200 p-4 mb-6">
              <h1 className="text-lg sm:text-xl md:text-2xl mt-2 sm:mt-4">
                Coupon code
              </h1>
              <p className="text-gray-400 mt-2 sm:mt-4 text-sm">
                Enter your coupon code if you have one
              </p>
              <h2 className="font-semibold mt-4">Coupon code</h2>
              <input
                type="text"
                className="w-full sm:w-52 h-12 sm:h-14 border border-gray-100 p-2 mt-4 mb-6"
              />
            </div>
            <Link
              to={"/"}
              className="px-6 py-3 border-2 bg-[#82ae46] border-[#82ae46] text-white rounded-full hover:bg-transparent hover:text-[#82ae46] transition duration-300 ease-in-out text-base sm:text-lg"
            >
              Apply Coupon
            </Link>
          </div>

          {/* Card 2 */}
          <div data-aos="fade-up" data-aos-delay="100">
            <div className="border border-gray-200 p-4 mb-6">
              <h1 className="text-lg sm:text-xl md:text-2xl mt-2 sm:mt-4">
                Estimate shipping and tax
              </h1>
              <p className="text-gray-400 mt-2 sm:mt-4 text-sm">
                Enter your details below
              </p>
              {["Country", "State/Province", "Zip/Postal Code"].map(
                (field, idx) => (
                  <div key={idx} className="mt-4">
                    <h2 className="font-semibold">{field}</h2>
                    <input
                      type="text"
                      className="w-full sm:w-52 h-12 sm:h-14 border border-gray-100 p-2 mt-2 mb-4"
                    />
                  </div>
                )
              )}
            </div>
            <Link
              to={"/"}
              className="px-6 py-3 border-2 bg-[#82ae46] border-[#82ae46] text-white rounded-full hover:bg-transparent hover:text-[#82ae46] transition duration-300 ease-in-out text-base sm:text-lg"
            >
              Estimate
            </Link>
          </div>

          {/* Card 3 */}
          <div data-aos="fade-up" data-aos-delay="100">
            <div className="border border-gray-200 p-4 mb-6">
              <h1 className="text-lg sm:text-xl md:text-2xl mt-2 sm:mt-4">
                Cart Total
              </h1>

              {[
                { label: "Subtotal", value: "$20.60" },
                { label: "Delivery", value: "$0.00" },
                { label: "Discount", value: "$3.00" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between text-gray-400 py-2 sm:py-4 text-sm sm:text-base"
                >
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </div>
              ))}

              <hr className="border-t border-gray-300 my-2" />

              <div className="flex justify-between text-gray-400 py-2 sm:py-4 text-sm sm:text-base">
                <span>Total</span>
                <span className="text-black font-semibold">$17.00</span>
              </div>
            </div>
            <Link
              to={"/"}
              className="px-6 py-3 border-2 bg-[#82ae46] border-[#82ae46] text-white rounded-full hover:bg-transparent hover:text-[#82ae46] transition duration-300 ease-in-out text-base sm:text-lg"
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
