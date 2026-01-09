/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";

export default function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Login Data:", formData);
        navigate("/");
    };

    return (
        <div className="relative flex items-center justify-center h-screen overflow-hidden">
            {/*  Animated Background Gradient */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
            />

            {/*  Floating Particles */}
            {Array.from({ length: 10 }).map((_, index) => (
                <motion.div
                    key={index}
                    className="absolute bg-white opacity-30 w-2 h-2 rounded-full"
                    initial={{
                        x: Math.random() * window.innerWidth,
                        y: Math.random() * window.innerHeight,
                        scale: Math.random() * 1.5 + 0.5,
                    }}
                    animate={{
                        y: [-10, window.innerHeight + 10],
                        x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
                        rotate: [0, 360],
                    }}
                    transition={{
                        duration: Math.random() * 5 + 5,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
            ))}

            {/* 📌 Form Container */}
            <motion.div
                className="relative z-10 w-full max-w-md p-8 bg-white shadow-xl rounded-lg"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <h2 className="text-2xl font-bold text-center text-gray-800">Login</h2>

                <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                    {/* 📧 Email Input */}
                    <label className="relative block rounded-md border border-gray-200 shadow-xs focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
                        <span className="absolute inset-y-0 left-3 flex items-center text-gray-500">
                            <Mail size={20} />
                        </span>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="peer w-full p-3 pl-10 border-none bg-transparent placeholder-transparent focus:border-transparent focus:ring-0 focus:outline-none"
                            placeholder="Email"
                            required
                        />
                        <span className="pointer-events-none absolute left-10 top-0 -translate-y-1/2 bg-white px-1 text-xs text-gray-700 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-0 peer-focus:text-xs">
                            Email
                        </span>
                    </label>

                    {/* 🔒 Password Input */}
                    <label className="relative block rounded-md border border-gray-200 shadow-xs focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
                        <span className="absolute inset-y-0 left-3 flex items-center text-gray-500">
                            <Lock size={20} />
                        </span>
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="peer w-full p-3 pl-10 pr-10 border-none bg-transparent placeholder-transparent focus:border-transparent focus:ring-0 focus:outline-none"
                            placeholder="Password"
                            required
                        />
                        <span className="pointer-events-none absolute left-10 top-0 -translate-y-1/2 bg-white px-1 text-xs text-gray-700 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-0 peer-focus:text-xs">
                            Password
                        </span>
                        {/* 👁️ Toggle Password Visibility */}
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-3 flex items-center text-gray-500 focus:outline-none"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </label>

                    {/* 🚀 Submit Button */}
                    <motion.button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Login
                    </motion.button>
                </form>

                {/* 📝 Register Link */}
                <p className="mt-4 text-center text-gray-600">
                    Don't have an account?{" "}
                    <motion.span
                        className="text-blue-600 cursor-pointer"
                        whileHover={{ textDecoration: "underline" }}
                        onClick={() => navigate("/register")}
                    >
                        Register
                    </motion.span>
                </p>
            </motion.div>
        </div>
    );
}
