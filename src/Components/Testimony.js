import React from "react";
import { useEffect } from "react";
import Slider from "react-slick";
import { FaQuoteLeft } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import AOS from "aos";
import "aos/dist/aos.css";

const testimonials = [
  {
    id: 1,
    img: "/img/person_1.jpg",
    text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    name: "Garreth Smith",
    position: "Marketing Manager",
  },
  {
    id: 2,
    img: "/img/person_2.jpg",
    text: "Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
    name: "Alice Johnson",
    position: "UI Designer",
  },
  {
    id: 3,
    img: "/img/person_3.jpg",
    text: "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
    name: "David Wilson",
    position: "System Analyst",
  },
  {
    id: 4,
    img: "/img/person_1.jpg",
    text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    name: "Garreth Smith",
    position: "Marketing Manager",
  },
  {
    id: 5,
    img: "/img/person_1.jpg",
    text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    name: "Garreth Smith",
    position: "Marketing Manager",
  },
];

const TestimonialCarousel = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // whether animation should happen only once
    });
  }, []);
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0px",
    autoplay: false,
    autoplaySpeed: 3000,
    swipeToSlide: true,
    responsive: [
      {
        breakpoint: 1280, // large screens
        settings: { slidesToShow: 2, centerMode: false },
      },
      {
        breakpoint: 768, // tablets
        settings: { slidesToShow: 1, centerMode: false },
      },
      {
        breakpoint: 480, // small mobiles
        settings: {
          slidesToShow: 1,
          centerMode: false,
          arrows: false, // hide arrows on very small screens
        },
      },
    ],
    appendDots: (dots) => (
      <div className="mt-6">
        <ul className="flex justify-center gap-2 sm:gap-3">{dots}</ul>
      </div>
    ),
    customPaging: () => (
      <button className="w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 border-gray-400 transition-colors"></button>
    ),
  };

  return (
    <section className="py-12 sm:py-16 bg-gray-50">
      <div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <p className="text-[#82ae46] font-serif text-center mb-4 sm:mb-6 text-sm sm:text-base">
          Testimony
        </p>
        <h2 className="text-center text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-10">
          Our Satisfied Customers
        </h2>
        <p className="text-center text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mb-10 sm:mb-12">
          Far far away, behind the word mountains, far from the countries
          Vokalia and Consonantia, there live the blind texts. Separated they
          live in
        </p>

        <Slider {...settings}>
          {testimonials.map((t) => (
            <div key={t.id} className="px-2 sm:px-4">
              <div className="flex items-stretch relative">
                {/* Left Green Line (hidden on small screens for cleaner look) */}
                <div className="relative h-20 sm:h-28 mt-16 sm:mt-24 ml-2 sm:ml-4 hidden sm:block">
                  <div className="absolute left-1/2 -translate-x-1/2 h-full w-[2px] bg-gray-300"></div>
                  <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[3px] h-8 bg-[#82ae46]"></div>
                </div>

                {/* Testimonial Content */}
                <div className="flex-1 text-center">
                  {/* User Image */}
                  <div
                    className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full bg-center bg-cover mb-4 sm:mb-6 relative"
                    style={{
                      backgroundImage: `url(${t.img})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <span className="absolute -bottom-0 -right-0 bg-white text-[#82ae46] w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center rounded-full">
                      <FaQuoteLeft size={14} />
                    </span>
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-gray-600 italic mb-4 sm:mb-6 px-4 sm:px-8 text-sm sm:text-base">
                    "{t.text}"
                  </p>
                  <p className="font-semibold text-base sm:text-lg">{t.name}</p>
                  <p className="text-xs sm:text-sm text-gray-500 mb-10 sm:mb-16">
                    {t.position}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
