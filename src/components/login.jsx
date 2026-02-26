import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import loginBg from "../assets/login_bg.jpeg";
import { FiMail, FiLock } from "react-icons/fi";

function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const afterLogin = () => {
    setIsLoggedIn(true);
    navigate("/");
  };

  const signUpNavigation = () => {
    navigate("/signup");
  };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <div
        className="relative h-screen min-w-[390px] bg-cover bg-no-repeat bg-center border-2"
        style={{ backgroundImage: `url(${loginBg})` }}
      >
        <div className="absolute inset-0 bg-white opacity-40"></div>

        <div className="">
          <div className="relative z-10 flex items-center justify-center h-full flex flex-col">
            <div className="flex flex-col mt-8 ml-8">
              <div className="font-bold text-3xl mb-[16px]">Welcome Back</div>
              <div className="mb-[10px]">
                Yay! You're back! Thanks for shopping with us.
                <br /> We have excited deals and promotions going on, grab your
                pick now!{" "}
              </div>
            </div>
            <div className="text-xl font-bold -ml-[200px] mt-[120px] mb-4">
              LOG IN
            </div>

            <div className="flex items-center justify-center">
              <div className=" rounded-xl w-[330px]">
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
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
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full outline-none text-gray-800"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={afterLogin}
              className="bg-black text-white rounded-full text-[18px] w-[335px] h-[52px] active:scale-90 transform transition duration-300"
            >
              LOG IN
            </button>
            <div className="">
              Don't have an account?{" "}
              <button onClick={signUpNavigation} className="mt-2 text-blue-700">
                Register
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
