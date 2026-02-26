import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/* Icons */
import {
  FiBell,
  FiShoppingBag,
  FiHeart,
  FiSearch,
  FiUser,
  FiMapPin,
  FiCreditCard,
  FiHelpCircle,
} from "react-icons/fi";
import { CgMenuRightAlt } from "react-icons/cg";

/* Assets */
import shirt from "../assets/shirt.png";
import cap from "../assets/cap.png";
import hoodie from "../assets/hoodie.png";
import all from "../assets/allInOne.png";

/* -------------------------------------------
   Reusable Sidebar Menu Item
-------------------------------------------- */
const MenuItem = ({ icon, label, onClick, delay, isMenuOpen }) => (
  <div
    onClick={onClick}
    style={{ transitionDelay: isMenuOpen ? `${delay}ms` : "0ms" }}
    className={`flex items-center gap-4 cursor-pointer transition-all duration-300 hover:text-gray-300
      ${isMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"}
    `}
  >
    {icon}
    <span>{label}</span>
  </div>
);

/* -------------------------------------------
   TOP CATEGORY TABS (Popular, Men, Women, Sale)
-------------------------------------------- */
const CategoryTabs = ({ categories, activeCategory, setActiveCategory }) => {
  return (
    <div className="pt-[70px] text-center px-10">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={`
            px-4 py-2 text-sm font-medium transition-all duration-300 ease-in-out border-b-2
            ${
              activeCategory === category
                ? "text-black border-black text-lg shadow-xl"
                : "text-gray-500 border-transparent hover:text-gray-700"
            }
          `}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

/* -------------------------------------------
   SINGLE CATEGORY CARD
-------------------------------------------- */
const CategoryCard = ({ image, label, alt }) => {
  return (
    <div className="overflow-hidden active:scale-95 hover:scale-105 transition-transform">
      <div className="bg-[#D0D0D0] flex items-center justify-center p-3 rounded-[16px] h-[200px] border-2">
        <img
          className="max-h-full max-w-full object-contain"
          src={image}
          alt={alt}
        />
      </div>

      {/* Name without extra white space */}
      <div className="pt-2 text-center">
        <p className="font-bold text-base text-gray-800">{label}</p>
      </div>
    </div>
  );
};

/* -------------------------------------------
   CATEGORY GRID (Shirts, Caps, Hoodies, Custom)
-------------------------------------------- */
const CategoryGrid = () => {
  const items = [
    { image: shirt, label: "Shirts", alt: "shirts" },
    { image: cap, label: "Caps", alt: "caps" },
    { image: hoodie, label: "Hoodies", alt: "hoodies" },
    { image: all, label: "Your Custom", alt: "custom" },
  ];

  return (
    <div className="w-full mt-3">
      <div className="grid grid-cols-2 gap-3 mx-3 mt-4">
        {items.map((item) => (
          <CategoryCard
            key={item.label}
            image={item.image}
            label={item.label}
            alt={item.alt}
          />
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------
   MAIN HOME COMPONENT
-------------------------------------------- */
function Home({ isLoggedIn, setIsLoggedIn }) {
  const categories = ["Popular", "Mens", "Womens", "Sale"];

  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/login");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsMenuOpen(false);
  };

  const shippingNavigation = () => {
    navigate("/shipping");
  };

  const paymentNavigation = () => {
    navigate("/payment");
  };

  const aboutNavigation = () => {
    navigate("/about");
  };

  const cartNavigation = () => {
    navigate("/cart");
  };

  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [bellNoti, setBellNoti] = useState(false);
  const [cartNoti, setCartNoti] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center">
      <div className="w-full max-w-[390px] bg-white relative overflow-hidden shadow-2xl min-h-screen ">
        {/* ---------------- NAVBAR ---------------- */}
        <nav className="fixed top-0 left-0 right-0 mx-auto z-50 w-full max-w-[390px] bg-white shadow-md rounded-sm">
          <div className="flex justify-between items-center p-3">
            <p className="text-2xl font-bold">MORVEX</p>

            <div className="flex items-center space-x-6 text-xl">
              {!isLoggedIn ? (
                <>
                  <FiSearch className="cursor-pointer active:scale-90" />
                  <button
                    onClick={handleLogin}
                    className="bg-black text-white rounded-full text-xs w-[70px] h-[33px] active:scale-90"
                  >
                    LOG IN
                  </button>
                </>
              ) : (
                <>
                  {/* Bell */}
                  <div className="relative">
                    <FiBell
                      onClick={() => setBellNoti(!bellNoti)}
                      className="cursor-pointer active:scale-90"
                    />
                    {bellNoti && (
                      <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
                    )}
                  </div>

                  {/* Cart */}
                  <div className="relative">
                    <FiShoppingBag
                      onClick={() => {
                        setCartNoti(!cartNoti);
                        cartNavigation();
                      }}
                      className="cursor-pointer active:scale-90"
                    />
                    {cartNoti && (
                      <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
                    )}
                  </div>

                  <FiHeart className="cursor-pointer active:scale-90" />
                  <FiSearch className="cursor-pointer active:scale-90" />

                  <CgMenuRightAlt
                    onClick={() => setIsMenuOpen(true)}
                    className="cursor-pointer active:scale-90"
                  />
                </>
              )}
            </div>
          </div>
        </nav>

        {/* ---------------- TABS ---------------- */}
        <CategoryTabs
          categories={categories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        {/* ---------------- CATEGORY GRID ---------------- */}
        <CategoryGrid />

        {/* ---------------- SIDEBAR OVERLAY ---------------- */}
        <div
          className={`absolute inset-0 z-[999] ${
            isMenuOpen ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div
            onClick={() => setIsMenuOpen(false)}
            className={`absolute inset-0 bg-black/60 transition-opacity ${
              isMenuOpen ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Sidebar */}
          <div
            className={`absolute top-0 right-0 h-full w-[85%] max-w-[320px]
              bg-black text-white px-6 py-6 flex flex-col
              transition-transform duration-300
              ${isMenuOpen ? "translate-x-0" : "translate-x-full"}
            `}
          >
            <div className="flex justify-end ">
              <button
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl active:scale-90"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div className="w-14 h-14 rounded-lg bg-white/10 flex items-center justify-center">
                👤
              </div>
              <div>
                <p>User Name</p>
                <p className="text-xs text-gray-400">user@morvex.com</p>
              </div>
            </div>

            <div className="mt-10 space-y-8 text-sm">
              <MenuItem
                isMenuOpen={isMenuOpen}
                delay={100}
                icon={<FiShoppingBag />}
                onClick={cartNavigation}
                label="Cart"
              />
              <MenuItem
                isMenuOpen={isMenuOpen}
                delay={150}
                icon={<FiUser />}
                label="My Details"
              />
              <MenuItem
                isMenuOpen={isMenuOpen}
                delay={200}
                icon={<FiMapPin />}
                label="Address"
                onClick={shippingNavigation}
              />
              <MenuItem
                isMenuOpen={isMenuOpen}
                delay={250}
                icon={<FiCreditCard />}
                label="Payment"
                onClick={paymentNavigation}
              />
              <MenuItem
                isMenuOpen={isMenuOpen}
                delay={300}
                icon={<FiBell />}
                label="Notifications"
              />
              <MenuItem
                isMenuOpen={isMenuOpen}
                delay={350}
                icon={<FiHelpCircle />}
                label="About"
                onClick={aboutNavigation}
              />
            </div>

            <div className="mt-auto pt-6 border-t border-white/10">
              <button
                onClick={handleLogout}
                className="text-sm text-gray-400 hover:scale-105 active:scale-90"
              >
                LOG OUT
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
