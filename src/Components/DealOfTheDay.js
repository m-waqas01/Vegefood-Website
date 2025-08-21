import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const DealSection = () => {
  const calculateTimeLeft = () => {
    const difference = +new Date("2025-12-31T23:59:59") - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // whether animation should happen only once
    });
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="relative bg-cover bg-center py-16 px-6 sm:px-10"
      style={{ backgroundImage: "url(/img/bg_3.jpg)" }}
      data-aos="fade-up"
      data-aos-delay="100"
    >
      {/* Right side text */}
      <div className="max-w-lg lg:ml-auto text-center lg:text-left bg-white/70 lg:bg-transparent p-6 lg:p-0 rounded-xl">
        <p className="text-lg font-serif text-[#82ae46] mt-4">
          Best price for you
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 pt-4">
          Deal of the Day
        </h2>
        <p className="text-gray-600 mb-4 pt-4 text-sm sm:text-base">
          Far far away, behind the word mountains, far from the countries
          Vokalia and Consonantia
        </p>
        <p className="text-lg font-medium text-[#82ae46] font-serif">Spanish</p>
        <p className="text-xl sm:text-2xl font-bold text-gray-400 pt-4">
          $10 <span className="text-[#82ae46] ml-2">now $5 only</span>
        </p>

        {/* Countdown Timer */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-6 mt-10">
          <div className="text-center">
            <span className="block text-4xl sm:text-5xl font-bold text-[#82ae46]">
              {timeLeft.days || 0}
            </span>
            <p className="text-sm pt-2">Days</p>
          </div>
          <div className="text-center">
            <span className="block text-4xl sm:text-5xl font-bold text-[#82ae46]">
              {timeLeft.hours || 0}
            </span>
            <p className="text-sm pt-2">Hours</p>
          </div>
          <div className="text-center">
            <span className="block text-4xl sm:text-5xl font-bold text-[#82ae46]">
              {timeLeft.minutes || 0}
            </span>
            <p className="text-sm pt-2">Minutes</p>
          </div>
          <div className="text-center">
            <span className="block text-4xl sm:text-5xl font-bold text-[#82ae46]">
              {timeLeft.seconds || 0}
            </span>
            <p className="text-sm pt-2">Seconds</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DealSection;
