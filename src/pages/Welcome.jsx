import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-between">
      {/* Top visual with numbered yellow dots */}
      <div className="relative h-56">
        {/* absolute positioned dots */}
        <div className="absolute left-1/2 -translate-x-1/2 top-8">
          <div className="relative w-64 h-40">
            <div className="absolute w-9 h-9 -left-6 top-0 rounded-full bg-yellow-400 flex items-center justify-center text-sm font-bold text-white">1</div>
            <div className="absolute w-9 h-9 -left-10 top-10 rounded-full bg-yellow-400 flex items-center justify-center text-sm font-bold text-white">2</div>
            <div className="absolute w-9 h-9 -left-6 top-20 rounded-full bg-yellow-400 flex items-center justify-center text-sm font-bold text-white">3</div>
            <div className="absolute w-9 h-9 -left-2 top-24 rounded-full bg-yellow-400 flex items-center justify-center text-sm font-bold text-white">4</div>
            <div className="absolute w-9 h-9 top-28 left-14 rounded-full bg-yellow-400 flex items-center justify-center text-sm font-bold text-white">5</div>
          </div>
        </div>
      </div>

      {/* Bottom content */}
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900 mt-44">Welcome to PopX</h1>
        <p className="text-gray-500 mt-3">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

        <div className="mt-6 space-y-3">
          <Button onClick={() => navigate("/signup")} variant="primary">Create Account</Button>
          <Button onClick={() => navigate("/login")} variant="secondary">Already Registered? Login</Button>
        </div>
      </div>
    </div>
  );
}
