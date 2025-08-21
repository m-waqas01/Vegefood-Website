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
    AOS.init({ duration: 1000, once: true });
  }, []);

  const images = ["/img/bg_1.jpg", "/img/bg_2.jpg"];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setCurrent((prev) => (prev + 1) % images.length),
      3000
    );
    return () => clearInterval(timer);
  }, [images.length]);

  // ✅ Card Data (benefits/features)
  const benefits = [
    {
      title: "Free Shipping",
      desc: "On orders over $100",
      img: "/img/success.png",
      bg: "bg-[#e4b2d6]",
    },
    {
      title: "Always Fresh",
      desc: "Product well packaged",
      img: "/img/vegetable.png",
      bg: "bg-[#dcc698]",
    },
    {
      title: "Superior Quality",
      desc: "Quality Products",
      img: "/img/reward.png",
      bg: "bg-[#a2d1e1]",
    },
    {
      title: "Support",
      desc: "24/7 Support",
      img: "/img/customer-service.png",
      bg: "bg-[#dcd691]",
    },
  ];

  // ✅ Product Data
  const products = [
    {
      id: 1,
      name: "Bell Pepper",
      price: 80,
      oldPrice: 120,
      img: "/img/product-1.jpg",
      discount: "30%",
    },
    { id: 2, name: "Strawberry", price: 120, img: "/img/product-2.jpg" },
    { id: 3, name: "Green Beans", price: 120, img: "/img/product-3.jpg" },
    { id: 4, name: "Purple Cabbage", price: 120, img: "/img/product-4.jpg" },
    {
      id: 5,
      name: "Tomato",
      price: 80,
      oldPrice: 120,
      img: "/img/product-5.jpg",
      discount: "30%",
    },
    { id: 6, name: "Brocolli", price: 120, img: "/img/product-6.jpg" },
    { id: 7, name: "Carrots", price: 120, img: "/img/product-7.jpg" },
    { id: 8, name: "Fruit Juice", price: 120, img: "/img/product-8.jpg" },
  ];

  return (
    <>
      {/* Hero / Slider */}
      <section className="relative w-full min-h-screen overflow-hidden">
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/60" />

        <div
          className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center"
          data-aos="fade-up"
        >
          <h1 className="text-3xl sm:text-4xl md:text-6xl text-white font-mono drop-shadow-lg mb-6 leading-tight">
            We serve fresh vegetables & fruits
          </h1>
          <p className="text-sm sm:text-lg md:text-xl text-gray-200 mb-8 max-w-2xl uppercase">
            We deliver organic vegetables & fruits
          </p>
          <Link
            to="/"
            className="px-6 py-2 text-lg rounded-full border-2 bg-[#82ae46] border-[#82ae46] text-white hover:bg-transparent hover:text-[#82ae46] transition"
          >
            View Details
          </Link>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="mt-20 px-6 lg:px-20">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 text-center">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="flex flex-col items-center group"
              data-aos="fade-up"
            >
              <div
                className={`${b.bg} group-hover:bg-[#82ae46] w-24 h-24 rounded-full flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-105`}
              >
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <FaRegCircle className="absolute text-white w-full h-full" />
                  <img
                    src={b.img}
                    alt={b.title}
                    className="w-10 relative z-10"
                  />
                </div>
              </div>
              <h3 className="text-lg font-semibold group-hover:text-[#82ae46]">
                {b.title}
              </h3>
              <span className="text-sm text-gray-600 group-hover:text-[#82ae46]">
                {b.desc}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section className="mt-20 px-6 lg:px-20">
        <div
          className="grid lg:grid-cols-3 md:grid-cols-2 gap-6"
          data-aos="fade-up"
        >
          {/* Left */}
          <div className="flex flex-col gap-4">
            {["category-1.jpg", "category-2.jpg"].map((img, idx) => (
              <div key={idx} className="relative">
                <img
                  src={`/img/${img}`}
                  alt=""
                  className="w-full h-[250px] sm:h-[300px] object-cover rounded-lg"
                />
                <span className="absolute bottom-0 bg-[#82ae46] text-white px-3 py-1 text-sm font-bold">
                  {idx === 0 ? "Vegetables" : "Fruits"}
                </span>
              </div>
            ))}
          </div>

          {/* Center */}
          <div className="flex flex-col gap-4">
            <div className="hidden lg:flex items-center justify-center bg-[#f8f8f8] h-[300px] text-center p-6 rounded-lg">
              <div>
                <h2 className="text-[#82ae46] text-2xl font-serif">
                  Vegetables
                </h2>
                <p className="py-2">Protect the health of every home</p>
                <button className="px-6 py-2 border-2 bg-[#82ae46] border-[#82ae46] text-white rounded-full hover:bg-transparent hover:text-[#82ae46] transition">
                  Shop Now
                </button>
              </div>
            </div>
            <div
              className="relative rounded-lg overflow-hidden h-[300px] bg-no-repeat bg-center"
              style={{
                backgroundImage: 'url("/img/category.jpg")',
                backgroundSize: "contain",
              }}
            >
              <div className="lg:hidden absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white text-center p-6">
                <h2 className="text-[#82ae46] text-2xl font-serif">
                  Vegetables
                </h2>
                <p className="py-2">Protect the health of every home</p>
                <button className="px-6 py-2 border-2 bg-[#82ae46] border-[#82ae46] text-white rounded-full hover:bg-transparent hover:text-[#82ae46] transition">
                  Shop Now
                </button>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-4">
            {["category-3.jpg", "category-4.jpg"].map((img, idx) => (
              <div key={idx} className="relative">
                <img
                  src={`/img/${img}`}
                  alt=""
                  className="w-full h-[250px] sm:h-[300px] object-cover rounded-lg"
                />
                <span className="absolute bottom-0 bg-[#82ae46] text-white px-3 py-1 text-sm font-bold">
                  {idx === 0 ? "Juices" : "Dried"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="mt-20 px-6 lg:px-20 text-center">
        <p className="text-[#82ae46] font-serif">Featured Products</p>
        <h2 className="text-2xl font-bold mt-2">Our Products</h2>
        <p className="mt-2 text-gray-400">
          Far far away, behind the word mountains, far from the countries
          Vokalia and Consonantia
        </p>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mt-8">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white border border-gray-200 group relative overflow-hidden transition hover:shadow-lg"
            >
              {p.discount && (
                <span className="absolute top-2 left-2 bg-[#82ae46] text-white px-2 py-1 text-xs rounded">
                  {p.discount}
                </span>
              )}
              <img
                src={p.img}
                alt={p.name}
                className="w-full transition-transform duration-500 group-hover:scale-105"
              />
              <h2 className="mt-3 font-semibold uppercase">{p.name}</h2>

              <div className="relative flex justify-center mb-4 mt-2 h-8">
                {p.oldPrice ? (
                  <>
                    <div className="absolute flex gap-3 opacity-100 group-hover:opacity-0 transition-opacity">
                      <p className="line-through text-gray-500">
                        ${p.oldPrice}
                      </p>
                      <p className="text-[#82ae46] font-bold">${p.price}</p>
                    </div>
                    <div className="absolute hidden group-hover:flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      {[RxHamburgerMenu, MdOutlineShoppingCart, FaHeart].map(
                        (Icon, i) => (
                          <div
                            key={i}
                            className="bg-[#82ae46] p-2 rounded-full text-white hover:bg-[#6f9d3c] cursor-pointer transition"
                          >
                            <Icon />
                          </div>
                        )
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-[#82ae46] font-bold group-hover:hidden">
                      ${p.price}
                    </p>
                    <div className="hidden group-hover:flex gap-3">
                      {[RxHamburgerMenu, MdOutlineShoppingCart, FaHeart].map(
                        (Icon, i) => (
                          <div
                            key={i}
                            className="bg-[#82ae46] p-2 rounded-full text-white hover:bg-[#6f9d3c] cursor-pointer transition"
                          >
                            <Icon />
                          </div>
                        )
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Deal Section */}
      <section className="mt-20">
        <DealOfTheDay />
      </section>

      {/* Testimony */}
      <section>
        <Testimony />
      </section>

      {/* Partners */}
      <section className="border-t border-gray-300 mt-20">
        <div
          className="flex justify-center gap-10 flex-wrap mt-10 mb-10"
          data-aos="fade-up"
        >
          {[
            "partner-1.png",
            "partner-2.png",
            "partner-3.png",
            "partner-4.png",
            "partner-5.png",
          ].map((p, i) => (
            <img
              key={i}
              src={`/img/${p}`}
              alt={`Partner ${i + 1}`}
              className="h-16 object-contain"
            />
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;
