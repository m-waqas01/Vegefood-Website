import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { MdMessage } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";
import { FaCalendarAlt, FaUser } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const Blog = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full min-h-[60vh] sm:min-h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/img/bg_1.jpg)" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/60"></div>

        <div
          className="relative z-10 flex flex-col items-center justify-center min-h-[60vh] sm:min-h-screen px-4 text-center uppercase"
          data-aos="fade-up"
        >
          <nav>
            <ul className="text-white flex gap-2 tracking-[0.3em] text-sm sm:text-base">
              <li>
                <Link to={"/"}>Home</Link>
              </li>
              <li>
                <span>Blog</span>
              </li>
            </ul>
          </nav>
          <h1 className="text-xl sm:text-2xl md:text-3xl text-white drop-shadow-lg mb-6 tracking-[0.3em] font-bold">
            Blog
          </h1>
        </div>
      </section>

      {/* Blog Section */}
      <section className="p-6 sm:p-10 lg:p-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Blog Posts */}
          <div className="lg:col-span-2 flex flex-col gap-10">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="flex flex-col md:flex-row gap-6 md:gap-10"
                data-aos="fade-up"
              >
                <img
                  src={`/img/image_${item}.jpg`}
                  alt="Blog thumbnail"
                  className="w-full md:w-72 h-60 object-cover rounded-md"
                />
                <div className="flex-1">
                  <p className="flex items-center gap-2 text-sm text-gray-500">
                    <span>July 2019 Admin</span>
                    <MdMessage className="text-gray-400" />
                    <span>3</span>
                  </p>
                  <h1 className="hover:text-[#82ae46] mt-4 font-semibold text-lg cursor-pointer">
                    Even the all-powerful Pointing has no control about the
                    blind texts
                  </h1>
                  <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                    Far far away, behind the word mountains, far from the
                    countries Vokalia and Consonantia, there live the blind
                    texts.
                  </p>
                  <button className="bg-[#82ae46] px-6 py-2 rounded-full font-semibold text-white border border-[#82ae46] hover:bg-white hover:text-[#82ae46] transition-colors mt-6">
                    Read more
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-8" data-aos="fade-up">
            {/* Search Box */}
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 w-full">
              <input
                type="text"
                placeholder="Search..."
                className="flex-1 outline-none text-sm"
              />
              <IoIosSearch className="text-gray-500" size={20} />
            </div>

            {/* Categories */}
            <div className="p-4 border rounded-md">
              <h1 className="text-xl font-semibold mb-4">Categories</h1>
              {[
                ["Vegetables", 12],
                ["Fruits", 22],
                ["Juice", 37],
                ["Dried", 42],
              ].map(([name, count]) => (
                <div
                  key={name}
                  className="flex justify-between py-2 text-sm sm:text-base"
                >
                  <span>{name}</span>
                  <span className="text-gray-400">({count})</span>
                </div>
              ))}
            </div>

            {/* Recent Blog */}
            <div>
              <h1 className="text-xl font-semibold mb-4">Recent Blog</h1>
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4 mb-4">
                  <img
                    src={`/img/image_${i}.jpg`}
                    alt="Blog thumbnail"
                    className="w-24 h-20 object-cover rounded-md"
                  />
                  <div>
                    <h1 className="hover:text-[#82ae46] text-base sm:text-lg cursor-pointer leading-snug">
                      Even the all-powerful Pointing has no control about the
                      blind texts
                    </h1>
                    <p className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mt-2 flex-wrap">
                      <FaCalendarAlt className="text-gray-400" />
                      <span>April 09, 2019</span>
                      <FaUser className="text-gray-400" />
                      <span>Admin</span>
                      <MdMessage className="text-gray-400" />
                      <span>3</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Tag Cloud */}
            <div>
              <h1 className="text-xl font-semibold mb-4">Tag Cloud</h1>
              <div className="flex flex-wrap gap-2">
                {[
                  "Fruits",
                  "Tomato",
                  "Mango",
                  "Apple",
                  "Carrots",
                  "Orange",
                  "Pepper",
                  "Eggplant",
                ].map((tag) => (
                  <button
                    key={tag}
                    className="border border-gray-200 px-3 py-1 text-sm text-gray-500 hover:border-black"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Paragraph */}
            <div>
              <h1 className="text-xl font-semibold mb-4">Paragraph</h1>
              <p className="text-gray-500 text-sm leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Ducimus itaque, autem necessitatibus voluptate quod mollitia
                delectus aut, sunt placeat nam vero culpa sapiente consectetur
                similique, inventore eos fugit cupiditate numquam!
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
