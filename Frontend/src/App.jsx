import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Login from "./components/Login";
import Registration from "./components/Registration";
import SliderCart from "./SliderCart";

function App() {
  const [login, setLogin] = useState(false);

  useEffect(() => {
    const t = localStorage.getItem("token");
    if (t) {
      setLogin(true);  // ✅ if token exists, user stays logged in
    }
  }, []);

  return (
    <>
      {/* Header always visible */}
      <Header login={login} setLogin={setLogin} />
      <SliderCart/>
      <Routes>
        {/* Default route */}
        <Route
          path="/"
          element={login ? <Navigate to="/home" /> : <Login setLogin={setLogin} />}
        />

        {/* Registration */}
        <Route
          path="/register"
          element={login ? <Navigate to="/home" /> : <Registration setLogin={setLogin} />}
        />

        {/* Protected Home Page */}
        <Route
          path="/home"
          element={login ? <div className="p-10">Welcome to Home Page 🎉</div> : <Navigate to="/" />}
        />
      </Routes>
    </>
  );
}

export default App;
