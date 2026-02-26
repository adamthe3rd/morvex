import logo from "../assets/Mlogo.png";
import { useNavigate } from "react-router-dom";

function Shipping() {
  const navigate = useNavigate();

  const backHome = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center">
      <div className="w-full max-w-[390px] min-w-[390px] bg-gray-100 relative overflow-hidden shadow-2xl min-h-screen border-2">
        <div>
          <div className="flex">
            <div className="text-4xl font-bold mt-8 ml-6">MORVEX</div>
            <img src={logo} className="h-[160px] w-[160px] -mt-5 -ml-10" />
          </div>
          <div className="flex justify-center -mt-10 text-3xl font-semibold">
            Shipping Address
          </div>
          <div className="space-y-4 mt-5 ml-4">
            <input
              type="text"
              id="first-name"
              name="first-name"
              placeholder="First Name"
              className="bg-gray-50 p-3 border border-gray-700 rounded-md w-[350px] focus:outline-none focus:border-black focus:ring-1 focus:ring-back text-sm "
            />
            <input
              type="text"
              id="last-name"
              name="last-name"
              placeholder="Last Name"
              className="bg-gray-50 p-3 border border-gray-700 rounded-md w-[350px] focus:outline-none focus:border-black focus:ring-1 focus:ring-back text-sm "
            />
            <input
              type="text"
              id="phone-number"
              name="phone-number"
              placeholder="Phone Number"
              className="bg-gray-50 p-3 border border-gray-700 rounded-md w-[350px] focus:outline-none focus:border-black focus:ring-1 focus:ring-back text-sm "
            />
            <input
              type="text"
              id="address"
              name="address"
              placeholder="Address"
              className="bg-gray-50 p-3 border border-gray-700 rounded-md w-[350px] focus:outline-none focus:border-black focus:ring-1 focus:ring-back text-sm "
            />
            <input
              type="text"
              id="city"
              name="city"
              placeholder="City"
              className="bg-gray-50 p-3 border border-gray-700 rounded-md w-[350px] focus:outline-none focus:border-black focus:ring-1 focus:ring-back text-sm "
            />
            <div className="flex space-x-12 ml-0.5">
              <input
                type="text"
                id="zip-code"
                name="zip-code"
                placeholder="Zip Code"
                className="bg-gray-50 p-3 border border-gray-700 rounded-md w-[150px] focus:outline-none focus:border-black focus:ring-1 focus:ring-back text-sm "
              />
              <input
                type="text"
                id="state"
                name="state"
                placeholder="State"
                className="bg-gray-50 p-3 border border-gray-700 rounded-md w-[150px] focus:outline-none focus:border-black focus:ring-1 focus:ring-back text-sm "
              />
            </div>
          </div>
          <div className="mt-8 flex justify-center">
            <button
              onClick={backHome}
              className="bg-black text-white rounded-full text-2xl w-[335px] h-[52px] active:scale-90 transform transition duration-300"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Shipping;
