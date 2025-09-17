import React from "react";
import { Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Account from "./pages/Account";
import PhoneFrame from "./components/PhoneFrame";

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-100">
      {/* Phone mockup frame */}
      <PhoneFrame>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/account" element={<Account />} />
        </Routes>
      </PhoneFrame>
    </div>
  );
}
