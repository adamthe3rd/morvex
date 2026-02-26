import React from "react";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import logo from "../assets/Mlogo.png";

function About() {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-[390px] bg-white min-h-screen shadow-2xl px-4 py-4">
        {/* Logo & Title */}
        <div className="flex -mt-6 justify-center">
          <img
            src={logo}
            alt="MORVEX Logo"
            className="w-[180px] -ml-28 -mt-10"
          />
          <div className="flex flex-col mt-4 -ml-14">
            <h1 className="text-2xl font-semibold tracking-wide">
              ABOUT MORVEX
            </h1>
            <p className="text-md text-gray-500">Where ideas become fashion</p>
          </div>
        </div>

        {/* Cards */}
        <div className="space-y-3 -mt-14">
          {/* Our Story */}
          <div className="bg-gray-200 rounded-xl p-3 shadow-md shadow-gray-900/30">
            <h2 className="font-semibold mb-1">OUR STORY</h2>
            <p className="text-sm text-gray-700 leading-relaxed -mt-1">
              Morvex is a modern fashion brand built for everyday expression.
              <br />
              we turn idea into wearable design
            </p>
          </div>

          {/* Our Mission */}
          <div className="bg-gray-200 rounded-xl p-3 shadow-md shadow-gray-900/30">
            <h2 className="font-semibold mb-1">OUR MISSION</h2>
            <p className="text-sm text-gray-700 leading-relaxed -mt-1">
              Premium quality material
              <br />
              Minimal & modern design
              <br />
              Everyday comfort
              <br />
              Timeless style
            </p>
          </div>

          {/* Why Morvex */}
          <div className="bg-gray-200 rounded-xl p-3 shadow-md shadow-gray-900/30">
            <h2 className="font-semibold mb-1">WHY MORVEX</h2>
            <p className="text-sm text-gray-700 leading-relaxed -mt-1">
              Designed for individuality.
              <br />
              Made to last.
              <br />
              Built for confidence
            </p>
          </div>

          {/* Our Promise */}
          <div className="bg-gray-200 rounded-xl p-3 shadow-md shadow-gray-900/30">
            <h2 className="font-semibold mb-1">OUR PROMISE</h2>
            <p className="text-sm text-gray-700 leading-relaxed -mt-1">
              We focus on detail, fit, and fabric so every piece feels as good
              as it looks.
            </p>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-8 mt-4 text-2xl">
          <a
            href="https://www.instagram.com/morvexapparel?igsh=MXhoMTAxN3h3NHFzdg=="
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition"
          >
            <FaInstagram />
          </a>

          <a
            href="https://www.facebook.com/profile.php?id=61585298016195&sfnsn=wa"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition"
          >
            <FaFacebookF />
          </a>

          <a
            href="https://www.tiktok.com/@morvexapparel?_r=1&_t=ZS-92MK3KxwThM"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition"
          >
            <FaTiktok />
          </a>
        </div>
      </div>
    </div>
  );
}

export default About;
