import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SignUpBg from "../assets/signup_bg.jpeg";
import { FiMail, FiLock } from "react-icons/fi";
import { IoPersonOutline } from "react-icons/io5";

function SignUp({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const afterLogin = () => {
    setIsLoggedIn(true);
    navigate("/");
  };

  const LoginNavigation = () => {
    navigate("/login");
  };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <div
        className="relative h-screen min-w-[390px] bg-cover bg-no-repeat bg-center border-2"
        style={{ backgroundImage: `url(${SignUpBg})` }}
      >
        <div className="absolute inset-0 bg-white opacity-40"></div>

        <div className="">
          <div className="relative z-10 flex items-center justify-center h-full flex flex-col">
            <div className="flex flex-col mt-8 ml-8">
              <div className="font-bold text-3xl mb-[16px]">
                Get’s started With Morvex
              </div>
              <div className="flex">
                <div className="">Already have an account? </div>
                <button onClick={LoginNavigation} className="text-blue-700">
                  Login
                </button>
              </div>
            </div>
            <div className="text-xl font-bold mr-[220px] mt-[75px] mb-4">
              SignUp
            </div>
            <div className="flex items-center justify-center mt-2">
              <div className=" rounded-xl w-[330px]">
                <div className="mb-4 ">
                  <label className="block mb-1 " htmlFor="email">
                    NAME
                  </label>
                  <div className="flex items-center border border-gray-800 rounded-lg px-3 py-2 focus-within:ring focus-within:ring-black bg-white">
                    <IoPersonOutline className="text-gray-800 mr-2" />
                    <input
                      id="name"
                      type="text"
                      placeholder="Your Name"
                      className="w-full outline-none text-gray-800"
                    />
                  </div>
                </div>

                <div className="mb-4 ">
                  <label className="block mb-1 " htmlFor="email">
                    EMAIL
                  </label>
                  <div className="flex items-center border border-gray-800 rounded-lg px-3 py-2 focus-within:ring focus-within:ring-black bg-white">
                    <FiMail className="text-gray-800 mr-2" />
                    <input
                      id="email"
                      type="email"
                      placeholder="name@email.com"
                      className="w-full outline-none text-gray-800"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block mb-1" htmlFor="password">
                    PASSWORD
                  </label>
                  <div className="flex items-center border border-gray-800 rounded-lg px-3 py-2 focus-within:ring focus-within:ring-black bg-white">
                    <FiLock className="text-gray-800 mr-2" />
                    <input
                      id="password"
                      type="password"
                      placeholder="********"
                      className="w-full outline-none text-gray-800"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={LoginNavigation}
              className=" bg-black text-white rounded-full text-[18px] w-[335px] h-[52px] active:scale-90 transform transition duration-300"
            >
              Register
            </button>
            <div className="mt-4">
              By joining I agree to receive emails from Morvex.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SignUp;
