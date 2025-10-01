import React from "react";
import { Link, useNavigate } from "react-router-dom";

import imgss from "../assets/img11.jpg";
import minutes from "../assets/img2.jpg";
import mobiles from "../assets/img3.jpg";
import fashion from "../assets/img4.jpg";
import electronics from "../assets/img5.jpg";
import home from "../assets/img6.jpg";
import tv from "../assets/img7.jpg";
import flight from "../assets/img8.jpg";
import beauty from "../assets/img9.jpg";
import grocery from "../assets/img10.jpg";

function Header({ login, setLogin }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setLogin(false);
    navigate("/");
  };

  return (
    <>
      {/* 🔹 Top bar: Logo + Search + Profile/Login */}
      <div className="w-full flex justify-between items-center bg-white py-3 px-6 shadow">
        {/* Logo */}
        <img src={imgss} alt="flipkart" className="h-16 object-contain cursor-pointer" />

        {/* Search bar */}
        <div className="flex flex-1 mx-6">
          <input
            type="text"
            placeholder="Search for products, brands and more"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none"
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700">
            Search
          </button>
        </div>

        {/* Profile + Logout (only if logged in) OR Login */}
        <div className="flex items-center gap-4">
          {login ? (
            <>
              <button className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-xl hover:bg-gray-200">
                <span>👤</span>
                <span>Profile</span>
              </button>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-4 py-2 rounded-xl text-white hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="bg-green-500 px-4 py-2 rounded-xl text-white hover:bg-green-600"
            >
              Login
            </button>
          )}
        </div>
      </div>

      {/* 🔹 Categories row */}
      <header className="bg-yellow-300 shadow">
        <div className="flex justify-center items-center gap-8 font-bold text-lg px-6 py-4 overflow-x-auto">
          <Link to="/Minutes" className="flex flex-col items-center">
            <img src={minutes} alt="minutes" className="h-16 w-16 object-contain" />
            <span>Minutes</span>
          </Link>

          <Link to="/Mobiles&Tablets" className="flex flex-col items-center">
            <img src={mobiles} alt="mobiles" className="h-16 w-16 object-contain" />
            <span>Mobiles & Tablets</span>
          </Link>

          <Link to="/Fashion" className="flex flex-col items-center">
            <img src={fashion} alt="fashion" className="h-16 w-16 object-contain" />
            <span>Fashion</span>
          </Link>

          <Link to="/Electronics" className="flex flex-col items-center">
            <img src={electronics} alt="electronics" className="h-16 w-16 object-contain" />
            <span>Electronics</span>
          </Link>

          <Link to="/Home&Furniture" className="flex flex-col items-center">
            <img src={home} alt="home" className="h-16 w-16 object-contain" />
            <span>Home & Furniture</span>
          </Link>

          <Link to="/TVs&Appliances" className="flex flex-col items-center">
            <img src={tv} alt="tv" className="h-16 w-16 object-contain" />
            <span>TVs & Appliances</span>
          </Link>

          <Link to="/Flight Bookings" className="flex flex-col items-center">
            <img src={flight} alt="flight" className="h-16 w-16 object-contain" />
            <span>Flight Bookings</span>
          </Link>

          <Link to="/Beauty,Food&Personal care" className="flex flex-col items-center">
            <img src={beauty} alt="beauty" className="h-16 w-16 object-contain" />
            <span>Beauty & Care</span>
          </Link>

          <Link to="/Grocery" className="flex flex-col items-center">
            <img src={grocery} alt="grocery" className="h-16 w-16 object-contain" />
            <span>Grocery</span>
          </Link>
        </div>
      </header>
    </>
  );
}

export default Header;
