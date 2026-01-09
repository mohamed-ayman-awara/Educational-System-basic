/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        
        console.log("Form Submitted:", formData);
        navigate('/login')
    };

    return (
        <div className="relative flex items-center justify-center min-h-screen bg-gray-100 overflow-hidden">
            {/*  Animated Background */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-r from-gray-900 to-blue-900"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
            />

            {/*  Floating Particles */}
            {Array.from({ length: 30 }).map((_, index) => (
                <motion.div
                    key={index}
                    className="absolute bg-white opacity-30 w-8 h-8 rounded-full"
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
                className="relative z-10 w-full max-w-md p-8 bg-white shadow-lg rounded-lg"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <h2 className="text-2xl font-bold text-center text-gray-800">Register</h2>

                <form className="mt-6" onSubmit={handleSubmit}>
                    {/* Name Input */}
                    <label className="relative block rounded-md border border-gray-900 shadow-xs focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600 mb-4">
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="peer w-full p-3 border-none bg-transparent placeholder-transparent focus:border-transparent focus:ring-0 focus:outline-none"
                            placeholder="Name"
                            required
                        />
                        <span className="pointer-events-none absolute left-3 top-0 -translate-y-1/2 bg-white px-1 text-xs text-gray-700 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-0 peer-focus:text-xs">
                            Name
                        </span>
                    </label>

                    {/* Email Input */}
                    <label className="relative block rounded-md border border-gray-200 shadow-xs focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600 mb-4">
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="peer w-full p-3 border-none bg-transparent placeholder-transparent focus:border-transparent focus:ring-0 focus:outline-none"
                            placeholder="Email"
                            required
                        />
                        <span className="pointer-events-none absolute left-3 top-0 -translate-y-1/2 bg-white px-1 text-xs text-gray-700 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-0 peer-focus:text-xs">
                            Email
                        </span>
                    </label>

                    {/* Password Input */}
                    <label className="relative block rounded-md border border-gray-200 shadow-xs focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600 mb-4">
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="peer w-full p-3 border-none bg-transparent placeholder-transparent focus:border-transparent focus:ring-0 focus:outline-none"
                            placeholder="Password"
                            required
                        />
                        <span className="pointer-events-none absolute left-3 top-0 -translate-y-1/2 bg-white px-1 text-xs text-gray-700 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-0 peer-focus:text-xs">
                            Password
                        </span>
                    </label>

                    {/* Confirm Password Input */}
                    <label className="relative block rounded-md border border-gray-200 shadow-xs focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600 mb-4">
                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className="peer w-full p-3 border-none bg-transparent placeholder-transparent focus:border-transparent focus:ring-0 focus:outline-none"
                            placeholder="Confirm Password"
                            required
                        />
                        <span className="pointer-events-none absolute left-3 top-0 -translate-y-1/2 bg-white px-1 text-xs text-gray-700 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-focus:top-0 peer-focus:text-xs">
                            Confirm Password
                        </span>
                    </label>

                    {/* Role Selection */}
                    <div className="relative block rounded-md border border-gray-200 shadow-xs focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600 mb-6">
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            className="w-full p-3 border-none bg-transparent focus:border-transparent focus:ring-0 focus:outline-none appearance-none"
                            required
                        >
                            <option value="" disabled hidden>
                                Select Role
                            </option>
                            <option value="graduated">Graduated</option>
                            <option value="undergraduated">Undergraduated</option>
                            <option value="professor">Professor</option>
                            <option value="admin">Admin</option>
                            <option value="teaching_assistant">Teaching Assistant</option>
                        </select>
                    </div>

                    {/* Submit Button */}
                    <motion.button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Register
                    </motion.button>
                </form>
            </motion.div>
        </div>
    );
}
