import { useState } from "react";
import { useNavigate } from "react-router-dom";
import OsuccessParticles from "../assets/Osuccess_particles.png";
import OfailedIcon from "../assets/Ofailed_icon.png";

function OrderSuccess() {
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(true);

  const afterLogin = () => {
    navigate("/");
  };

  const toCheckout = () => {
    navigate("/checkout");
  };

  return (
    <div className="min-h-screen w-full relative flex flex-col items-center justify-center p-6">
      {isSuccess ? (
        <div>
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <img src={OsuccessParticles} className="w-64 h-64 object-contain" />
          </div>

          {/* Text */}
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 text-center">
            Congrats! Your Order has been placed
          </h2>
          <p className="text-sm sm:text-base text-gray-500 mb-8 text-center">
            Your items have been placed and are on their way to being processed
          </p>

          {/* Buttons */}
          <div
            onClick={afterLogin}
            className="cursor-pointer w-full block bg-black text-white py-3 sm:py-4 rounded-full font-semibold mb-4 text-center hover:bg-gray-900 transition text-base sm:text-lg"
          >
            CONTINUE SHOPPING
          </div>

          <div
            onClick={afterLogin}
            className="cursor-pointer block text-sm sm:text-base text-gray-600 hover:text-black transition text-center"
          >
            ← Back to home
          </div>
        </div>
      ) : (
        <div>
          <div className="flex justify-center m-18">
            <img src={OfailedIcon} className="w-32 h-32 object-contain" />
          </div>

          {/* Text */}
          <h2 className="text-xl font-bold text-gray-900 mb-3 text-center">
            Oh Snap! Order Failed
          </h2>
          <p className="text-sm text-gray-500 mb-8 text-center">
            Looks like something went wrong while processing your request. Try
            again later.
          </p>

          {/* Buttons */}
          <div
            onClick={toCheckout}
            className="w-full block bg-black text-white py-3 rounded-full font-semibold mb-4 text-center hover:bg-gray-900 transition text-base"
          >
            TRY AGAIN
          </div>

          <div
            onClick={afterLogin}
            className="block text-sm text-gray-600 hover:text-black transition text-center"
          >
            ← Back to home
          </div>
        </div>
      )}
    </div>
  );
}

export default OrderSuccess;
