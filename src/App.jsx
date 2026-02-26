import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/home.jsx";
import Login from "./components/login.jsx";
import SignUp from "./components/signUp.jsx";
import Shipping from "./components/shipping.jsx";
import Payment from "./components/payment.jsx";
import About from "./components/about.jsx";
import OrderSuccess from "./components/Osuccess.jsx";
import CartPage from "./components/CartPage.jsx";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-[395px] bg-gray-300 flex justify-center items-center">
        <div className="max-w-[390px] bg-white h-full overflow-y-auto rounded-xl">
          <Routes>
            <Route
              path="/login"
              element={<Login setIsLoggedIn={setIsLoggedIn} />}
            />
            <Route
              path="/"
              element={
                <Home isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
              }
            />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/shipping" element={<Shipping />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/about" element={<About />} />
            <Route path="/orderState" element={<OrderSuccess />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
