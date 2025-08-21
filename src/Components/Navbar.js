import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IoCall } from "react-icons/io5";
import { FaPaperPlane } from "react-icons/fa6";
import { IoMdCart } from "react-icons/io";
import { MdArrowDropDown } from "react-icons/md";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Track scroll for showing/hiding top bar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50); // hide top bar after 50px scroll
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="max-w-auto">
        {/* Top info bar - hides after scroll */}
        {!isScrolled && (
          <div className="bg-[#82ae46] px-10 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:justify-between text-white gap-2 px-2 py-2 text-sm">
              <span className="flex gap-2 font-normal font-[sans-serif]">
                <IoCall className="mt-1" /> + 1235 2355 98
              </span>
              <span className="flex gap-2 uppercase font-normal font-[sans-serif]">
                <FaPaperPlane className="mt-1" /> youremail@email.com
              </span>
              <span className="uppercase font-[sans-serif]">
                3-5 Business days delivery & Free Returns
              </span>
            </div>
          </div>
        )}

        {/* Navbar */}
        <nav
          className={`
            ${
              isScrolled
                ? "fixed top-0 left-0 right-0 z-50 shadow-md"
                : "relative"
            }
            bg-black text-white md:bg-white md:text-black transition-all duration-300
          `}
        >
          <div className="flex items-center justify-between px-3 md:px-6 py-3">
            <Link
              to="/"
              className={`uppercase font-bold text-lg md:text-2xl ${
                menuOpen && "text-white"
              } md:text-[#82ae46] md:hover:text-black`}
            >
              VegeFoods
            </Link>

            {/* Desktop menu */}
            <ul className="hidden md:flex items-center space-x-8 font-mono font-extralight">
              <li>
                <Link to="/" className="hover:text-[#82ae46] font-sans">
                  Home
                </Link>
              </li>

              {/* Shop Dropdown */}
              <li
                className="relative group"
                onMouseEnter={() => setShopOpen(true)}
                onMouseLeave={() => setShopOpen(false)}
              >
                <button className="hover:text-[#82ae46] flex items-center gap-1 font-sans">
                  Shop <MdArrowDropDown />
                </button>
                {shopOpen && (
                  <div className="absolute top-full left-0 bg-white shadow-lg rounded-md py-2 w-40 z-[9999]">
                    <Link to="/shop" className="block px-4 py-2  ">
                      Shop
                    </Link>
                    <Link to="/wishlist" className="block px-4 py-2">
                      Wishlist
                    </Link>
                    <Link to="/singleproduct" className="block px-4 py-2 ">
                      Single Product
                    </Link>
                    <Link to="/cart" className="block px-4 py-2 ">
                      Cart
                    </Link>
                    <Link to="/checkout" className="block px-4 py-2 ">
                      Checkout
                    </Link>
                  </div>
                )}
              </li>

              <li>
                <Link to="/about" className="hover:text-[#82ae46] font-sans">
                  About
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#82ae46] font-sans">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#82ae46] font-sans">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="hover:text-[#82ae46] flex font-sans"
                >
                  <IoMdCart className="mt-1" />
                  [O]
                </Link>
              </li>
            </ul>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex items-center gap-1 text-gray-400 focus:outline-none"
            >
              <span className="text-2xl">☰</span>
              <span className="text-gray-400">MENU</span>
            </button>
          </div>

          {/* Mobile dropdown menu */}
          {menuOpen && (
            <div className="md:hidden bg-black text-white px-6 py-4 space-y-3">
              <Link to="/" className="block hover:text-[#82ae46]">
                Home
              </Link>

              {/* Mobile shop dropdown */}
              <div>
                <button
                  onClick={() => setShopOpen(!shopOpen)}
                  className="flex justify-between w-full gap-0"
                >
                  Shop <MdArrowDropDown />
                </button>
                {shopOpen && (
                  <div className="mt-2 space-y-2 pl-4">
                    <Link to="/shop" className="block hover:text-[#82ae46]">
                      Shop
                    </Link>
                    <Link to="/wishlist" className="block hover:text-[#82ae46]">
                      Wishlist
                    </Link>
                    <Link
                      to="/singleproduct"
                      className="block hover:text-[#82ae46]"
                    >
                      Single Product
                    </Link>
                    <Link to="/cart" className="block hover:text-[#82ae46]">
                      Cart
                    </Link>
                    <Link to="/checkout" className="block hover:text-[#82ae46]">
                      Checkout
                    </Link>
                  </div>
                )}
              </div>

              <Link to="/about" className="block hover:text-[#82ae46]">
                About
              </Link>
              <Link to="/blog" className="block hover:text-[#82ae46]">
                Blog
              </Link>
              <Link to="/contact" className="block hover:text-[#82ae46]">
                Contact
              </Link>

              <Link to="/cart" className="hover:text-[#82ae46] flex">
                <IoMdCart className="mt-1" />
                [O]
              </Link>
            </div>
          )}
        </nav>
      </div>

      {/* Push content down when navbar is fixed */}
      {isScrolled && <div className="h-[64px] md:h-[72px]"></div>}
    </>
  );
};

export default Navbar;
