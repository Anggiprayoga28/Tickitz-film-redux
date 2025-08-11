// src/pages/LoginPage.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../redux/slices/authSlices";
import { Link, useNavigate } from "react-router-dom";

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Email dan password wajib diisi!");
      return;
    }

    // Ambil data users dari localStorage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      dispatch(login(user)); // update redux
      alert("Login berhasil!");
      navigate("/"); // arahkan ke home
    } else {
      alert("Email atau password salah");
      console.log('error :' + error)
    }
  };

  return (
    <div className="bg-[url('/background.png')] h-screen w-screen bg-center bg-cover flex flex-col justify-center items-center bg-black/60 bg-blend-darken backdrop-brightness-75 px-6">
      <img
        src="/Logo-Tickitz.png"
        alt="Logo Tickitz"
        className="w-[40%] md:w-[10%] mb-14 scale-350"
      />
      <section className="bg-white w-[90vw] max-w-[500px] mx-auto rounded-2xl min-h-44 px-8 py-16 shadow-lg md:px-18">
        <h2 className="text-2xl font-bold text-center mb-8">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-lg font-extralight text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className="mt-1 w-full px-3 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-lg font-extralight text-gray-700"
            >
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="Enter your password"
                className="mt-1 w-full px-3 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <img
                className="absolute top-1/2 right-3 transform -translate-y-1/2 w-5 h-5 opacity-60 cursor-pointer"
                src="https://img.icons8.com/?size=100&id=7tg2iJatDNzj&format=png&color=838383"
                alt="Toggle password"
                onClick={() => setShowPassword(!showPassword)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-xl hover:bg-blue-700 text-white py-4 rounded-md transition duration-200"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
          Belum punya akun?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Registrasi
          </Link>
        </p>
      </section>
    </div>
  );
}

export default LoginPage;
