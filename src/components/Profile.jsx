import {
  FiBell,
  FiShoppingBag,
  FiHeart,
  FiMenu,
  FiCamera,
  FiPlus,
} from "react-icons/fi";

export default function Profile() {
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center overflow-x-hidden">
      <div className="w-full max-w-[100vw] sm:max-w-[430px] bg-white min-h-screen px-4 pt-4 pb-6">
        
        {/* Header */}
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-lg font-bold text-gray-900">MORVEX</h1>
          <div className="flex items-center gap-3">
            <button className="p-1.5 hover:bg-gray-100 rounded-lg transition">
              <FiBell className="text-base text-gray-700" />
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded-lg transition">
              <FiShoppingBag className="text-base text-gray-700" />
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded-lg transition">
              <FiHeart className="text-base text-gray-700" />
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded-lg transition">
              <FiMenu className="text-base text-gray-700" />
            </button>
          </div>
        </header>

        {/* Profile Banner */}
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-3xl px-5 py-7 text-center mb-14">
          <h2 className="text-sm font-semibold text-gray-800 tracking-wider">
            PROFILE
          </h2>
        </div>

        {/* Avatar */}
        <div className="relative -mt-20 mb-6 flex justify-center">
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
              <FiCamera className="text-xl text-gray-500" />
            </div>
            <button className="absolute bottom-1 right-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-1.5 shadow-md transition">
              <FiPlus className="text-xs" />
            </button>
          </div>
        </div>

        {/* User Info */}
        <h3 className="text-center text-base font-semibold text-gray-900 mb-8">
          Jane Cooper
        </h3>

        <div className="space-y-4">
          <div className="bg-gray-50 border border-gray-100 rounded-xl py-3.5 px-4">
            <label className="text-xs font-medium text-gray-500 mb-1 block">
              EMAIL
            </label>
            <p className="text-sm text-gray-900">jane.cooper@example.com</p>
          </div>
          
          <div className="bg-gray-50 border border-gray-100 rounded-xl py-3.5 px-4">
            <label className="text-xs font-medium text-gray-500 mb-1 block">
              PHONE NUMBER
            </label>
            <p className="text-sm text-gray-900">+1 (555) 123-4567</p>
          </div>
          
          <div className="bg-gray-50 border border-gray-100 rounded-xl py-3.5 px-4">
            <label className="text-xs font-medium text-gray-500 mb-1 block">
              ADDRESS
            </label>
            <p className="text-sm text-gray-900">123 Fashion Ave, New York, NY</p>
          </div>
        </div>

        {/* Action Button */}
        <button className="w-full mt-8 bg-gray-900 hover:bg-black text-white font-medium py-3 rounded-xl transition">
          Save Changes
        </button>

        {/* Footer */}
        <footer className="mt-10 text-center">
          <p className="text-xs text-gray-500">
            MORVEX • WHERE IDEAS BECOME FASHION
          </p>
        </footer>
      </div>
    </div>
  );
}