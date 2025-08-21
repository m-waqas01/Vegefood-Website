import React from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { MdMessage } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";
import { FaCalendarAlt, FaUser } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const Blog = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // whether animation should happen only once
    });
  }, []);

  return (
    <>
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
                <span>Blog</span>
              </li>
            </ul>
          </nav>
          <h1 className="text-2xl sm:text-2xl md:text-3xl text-white drop-shadow-lg mb-6 tracking-[0.3em] font-bold max-w-3xl">
            Blog
          </h1>
        </div>
      </section>

      {/* Blog section */}
      <section className="p-16">
        {/* Main Layout: 2 columns */}
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left side: blog cards (take 2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-10">
            {/* Blog Row 1 */}
            <div
              className="flex gap-10"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <img
                src="/img/image_1.jpg"
                alt="Blog thumbnail"
                className="w-72 h-60 object-cover"
              />
              <div className="w-80">
                <p className="flex items-center gap-2 text-sm text-gray-500">
                  <span>July 2019 Admin</span>
                  <MdMessage className="text-gray-400" />
                  <span>3</span>
                </p>
                <h1 className="hover:text-[#82ae46] mt-4 font-semibold text-lg cursor-pointer">
                  Even the all-powerful Pointing has no control about the blind
                  texts
                </h1>
                <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                  Far far away, behind the word mountains, far from the
                  countries Vokalia and Consonantia, there live the blind texts.
                </p>
                <button className="bg-[#82ae46] w-28 h-10 rounded-full font-semibold text-white border border-[#82ae46] hover:bg-white hover:text-[#82ae46] transition-colors mt-6">
                  Read more
                </button>
              </div>
            </div>

            {/* Row 2 */}
            <div
              className="flex gap-10 pt-14"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              {/* Image */}
              <img
                src="/img/image_2.jpg"
                alt="Blog thumbnail"
                className="w-72 h-60 object-cover"
              />

              {/* Text Section */}
              <div className="w-80">
                <p className="flex items-center gap-2 text-sm text-gray-500">
                  <span>July 2019 Admin</span>
                  <MdMessage className="text-gray-400" />
                  <span>3</span>
                </p>

                <h1 className="hover:text-[#82ae46] mt-4 font-semibold text-lg cursor-pointer">
                  Even the all-powerful Pointing has no control about the blind
                  texts
                </h1>

                <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                  Far far away, behind the word mountains, far from the
                  countries Vokalia and Consonantia, there live the blind texts.
                </p>

                <button className="bg-[#82ae46] w-28 h-10 rounded-full font-semibold text-white border border-[#82ae46] hover:bg-white hover:text-[#82ae46] transition-colors mt-6">
                  Read more
                </button>
              </div>
            </div>

            {/* Row 3 */}
            <div
              className="flex gap-10 pt-14"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              {/* Image */}
              <img
                src="/img/image_3.jpg"
                alt="Blog thumbnail"
                className="w-72 h-60 object-cover"
              />

              {/* Text Section */}
              <div className="w-80">
                <p className="flex items-center gap-2 text-sm text-gray-500">
                  <span>July 2019 Admin</span>
                  <MdMessage className="text-gray-400" />
                  <span>3</span>
                </p>

                <h1 className="hover:text-[#82ae46] mt-4 font-semibold text-lg cursor-pointer">
                  Even the all-powerful Pointing has no control about the blind
                  texts
                </h1>

                <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                  Far far away, behind the word mountains, far from the
                  countries Vokalia and Consonantia, there live the blind texts.
                </p>

                <button className="bg-[#82ae46] w-28 h-10 rounded-full font-semibold text-white border border-[#82ae46] hover:bg-white hover:text-[#82ae46] transition-colors mt-6">
                  Read more
                </button>
              </div>
            </div>

            {/* Row 4 */}
            <div
              className="flex gap-10 pt-14"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              {/* Image */}
              <img
                src="/img/image_4.jpg"
                alt="Blog thumbnail"
                className="w-72 h-60 object-cover"
              />

              {/* Text Section */}
              <div className="w-80">
                <p className="flex items-center gap-2 text-sm text-gray-500">
                  <span>July 2019 Admin</span>
                  <MdMessage className="text-gray-400" />
                  <span>3</span>
                </p>

                <h1 className="hover:text-[#82ae46] mt-4 font-semibold text-lg cursor-pointer">
                  Even the all-powerful Pointing has no control about the blind
                  texts
                </h1>

                <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                  Far far away, behind the word mountains, far from the
                  countries Vokalia and Consonantia, there live the blind texts.
                </p>

                <button className="bg-[#82ae46] w-28 h-10 rounded-full font-semibold text-white border border-[#82ae46] hover:bg-white hover:text-[#82ae46] transition-colors mt-6">
                  Read more
                </button>
              </div>
            </div>

            {/* Row 5 */}
            <div
              className="flex gap-10 pt-14"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              {/* Image */}
              <img
                src="/img/image_5.jpg"
                alt="Blog thumbnail"
                className="w-72 h-60 object-cover"
              />

              {/* Text Section */}
              <div className="w-80">
                <p className="flex items-center gap-2 text-sm text-gray-500">
                  <span>July 2019 Admin</span>
                  <MdMessage className="text-gray-400" />
                  <span>3</span>
                </p>

                <h1 className="hover:text-[#82ae46] mt-4 font-semibold text-lg cursor-pointer">
                  Even the all-powerful Pointing has no control about the blind
                  texts
                </h1>

                <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                  Far far away, behind the word mountains, far from the
                  countries Vokalia and Consonantia, there live the blind texts.
                </p>

                <button className="bg-[#82ae46] w-28 h-10 rounded-full font-semibold text-white border border-[#82ae46] hover:bg-white hover:text-[#82ae46] transition-colors mt-6">
                  Read more
                </button>
              </div>
            </div>

            {/* Row 6 */}
            <div
              className="flex gap-10 pt-14"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              {/* Image */}
              <img
                src="/img/image_6.jpg"
                alt="Blog thumbnail"
                className="w-72 h-60 object-cover"
              />

              {/* Text Section */}
              <div className="w-80">
                <p className="flex items-center gap-2 text-sm text-gray-500">
                  <span>July 2019 Admin</span>
                  <MdMessage className="text-gray-400" />
                  <span>3</span>
                </p>

                <h1 className="hover:text-[#82ae46] mt-4 font-semibold text-lg cursor-pointer">
                  Even the all-powerful Pointing has no control about the blind
                  texts
                </h1>

                <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                  Far far away, behind the word mountains, far from the
                  countries Vokalia and Consonantia, there live the blind texts.
                </p>

                <button className="bg-[#82ae46] w-28 h-10 rounded-full font-semibold text-white border border-[#82ae46] hover:bg-white hover:text-[#82ae46] transition-colors mt-6">
                  Read more
                </button>
              </div>
            </div>
          </div>

          {/* Right side: Sidebar (Search etc.) */}
          <div
            className="flex flex-col gap-6"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {/* Search Box */}
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
              <input
                type="text"
                placeholder="Search..."
                className="flex-1 outline-none text-sm"
              />
              <IoIosSearch className="text-gray-500" size={20} />
            </div>

            <div
              className=" p-4 mb-20 w-96 mt-16"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <h1 className="text-2xl mt-4">Categories</h1>

              <div className="flex gap-40  py-4">
                <span>Vegetables</span>
                <span className="text-gray-400">(12)</span>
              </div>
              <hr className="border-t border-gray-300 my-2" />
              <div className="flex gap-[200px]  py-4">
                <span>Fruits</span>
                <span className="text-gray-400">(22)</span>
              </div>
              <hr className="border-t border-gray-300 my-2" />
              <div className="flex gap-[205px]  py-4">
                <span>Juice</span>
                <span className="text-gray-400">(37)</span>
              </div>
              <hr className="border-t border-gray-300 my-2" />
              <div className="flex gap-[205px]  py-4">
                <span>Dried</span>
                <span className="text-gray-400">(42)</span>
              </div>
            </div>

            {/* Recent Blog */}
            <div
              className="lg:col-span-2 flex flex-col gap-10"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <h1 className="text-2xl">Recent Blog</h1>
              {/* Row 1 */}
              <div className="flex gap-5 pt-1">
                {/* Image */}
                <img
                  src="/img/image_6.jpg"
                  alt="Blog thumbnail"
                  className="w-24 h-20 object-cover"
                />

                {/* Text Section */}
                <div className="w-64" data-aos="fade-up" data-aos-delay="100">
                  <h1 className="hover:text-[#82ae46]  text-lg cursor-pointer leading-snug">
                    Even the all-powerful Pointing has no control about the
                    blind texts
                  </h1>

                  <p className="flex items-center gap-3 text-sm text-gray-500 mt-2">
                    <FaCalendarAlt className="text-gray-400" />
                    <span>April 09, 2019</span>

                    <FaUser className="text-gray-400" />
                    <span>Admin</span>

                    <MdMessage className="text-gray-400" />
                    <span>3</span>
                  </p>
                </div>
              </div>

              {/* Row 2 */}
              <div
                className="flex gap-5 pt-1"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                {/* Image */}
                <img
                  src="/img/image_6.jpg"
                  alt="Blog thumbnail"
                  className="w-24 h-20 object-cover"
                />

                {/* Text Section */}
                <div className="w-64">
                  <h1 className="hover:text-[#82ae46]  text-lg cursor-pointer leading-snug">
                    Even the all-powerful Pointing has no control about the
                    blind texts
                  </h1>

                  <p className="flex items-center gap-3 text-sm text-gray-500 mt-2">
                    <FaCalendarAlt className="text-gray-400" />
                    <span>April 09, 2019</span>

                    <FaUser className="text-gray-400" />
                    <span>Admin</span>

                    <MdMessage className="text-gray-400" />
                    <span>3</span>
                  </p>
                </div>
              </div>

              {/* Row 3 */}
              <div
                className="flex gap-5 pt-1"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                {/* Image */}
                <img
                  src="/img/image_6.jpg"
                  alt="Blog thumbnail"
                  className="w-24 h-20 object-cover"
                />

                {/* Text Section */}
                <div className="w-64">
                  <h1 className="hover:text-[#82ae46]  text-lg cursor-pointer leading-snug">
                    Even the all-powerful Pointing has no control about the
                    blind texts
                  </h1>

                  <p className="flex items-center gap-3 text-sm text-gray-500 mt-2">
                    <FaCalendarAlt className="text-gray-400" />
                    <span>April 09, 2019</span>

                    <FaUser className="text-gray-400" />
                    <span>Admin</span>

                    <MdMessage className="text-gray-400" />
                    <span>3</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-10" data-aos="fade-up" data-aos-delay="100">
              <h1 className="text-2xl">Tag Cloud</h1>
              <div className="flex gap-4 mt-6">
                <button className="border border-gray-200 focus:border-black px-4 py-1  text-gray-500 text-sm hover:border-black flex items-center justify-center ">
                  Fruits
                </button>
                <button className="border border-gray-200 focus:border-black px-4 py-1  text-gray-500 text-sm hover:border-black flex items-center justify-center ">
                  Tomato
                </button>
                <button className="border border-gray-200 focus:border-black px-4 py-1  text-gray-500 text-sm hover:border-black flex items-center justify-center ">
                  Mango
                </button>
                <button className="border border-gray-200 focus:border-black px-4 py-1  text-gray-500 text-sm hover:border-black flex items-center justify-center ">
                  Apple
                </button>
              </div>
              <div className="flex gap-4 mt-3">
                <button className="border border-gray-200 focus:border-black px-4 py-1  text-gray-500 text-sm hover:border-black flex items-center justify-center ">
                  Carrots
                </button>
                <button className="border border-gray-200 focus:border-black px-4 py-1  text-gray-500 text-sm hover:border-black flex items-center justify-center ">
                  Orange
                </button>
                <button className="border border-gray-200 focus:border-black px-4 py-1  text-gray-500 text-sm hover:border-black flex items-center justify-center ">
                  Pepper
                </button>
              </div>
              <div className="flex gap-4 mt-3">
                <button className="border border-gray-200 focus:border-black px-4 py-1  text-gray-500 text-sm hover:border-black flex items-center justify-center ">
                  Eggplant
                </button>
              </div>
            </div>

            {/* Text */}
            <div className="mt-10" data-aos="fade-up" data-aos-delay="100">
              <h1 className="text-2xl">Paragraph</h1>
              <p className="text-gray-400">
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
