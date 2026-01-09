/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const AuthPage = () => {
    const [isRegister, setIsRegister] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "",
    });
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    // Handle Input Change
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Handle Form Submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        // setError(null); 

        // const url = isRegister
        //     ? "https://your-backend-url.com/api/auth/register"
        //     : "https://your-backend-url.com/api/auth/login";

        // try {
        //     const res = await fetch(url, {
        //         method: "POST",
        //         headers: { "Content-Type": "application/json" },
        //         body: JSON.stringify(formData),
        //     });

        //     const data = await res.json();
        //     if (!res.ok) throw new Error(data.message || "Something went wrong");

        //     if (!isRegister) {
        //         // Save token & redirect on successful login
        //         localStorage.setItem("token", data.token);
        //         navigate("/"); // Redirect to dashboard after login
        //     } else {
        //         alert("Registration successful! You can now log in.");
        //         setIsRegister(false); // Switch to login view
        //     }
        // } catch (err) {
        //     setError(err.message);
        // }
        navigate('/')
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gradient-to-br from-blue-500 to-purple-700">
            <div className="w-full max-w-md p-8 bg-white rounded-3xl shadow-xl overflow-hidden">

                {/* Toggle Buttons */}
                <div className="flex justify-between mb-6 bg-gray-200 p-1 rounded-lg">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        className={`w-1/2 py-3 rounded-l-lg text-lg font-bold transition-all duration-500 ${!isRegister ? "bg-blue-600 text-white" : "bg-gray-200"
                            }`}
                        onClick={() => setIsRegister(false)}
                    >
                        Login
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        className={`w-1/2 py-3 rounded-r-lg text-lg font-bold transition-all duration-500 ${isRegister ? "bg-purple-600 text-white" : "bg-gray-200"
                            }`}
                        onClick={() => setIsRegister(true)}
                    >
                        Register
                    </motion.button>
                </div>

                {/* Animation Container */}
                <div className="relative w-full">
                    <AnimatePresence mode="wait">
                        {isRegister ? (
                            <motion.form
                                key="register"
                                initial={{ opacity: 0, x: 100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="w-full"
                                onSubmit={handleSubmit}
                            >
                                <h2 className="text-2xl font-bold text-gray-800 text-center mb-4">Create an Account</h2>
                                <input type="text" name="name" placeholder="Full Name" className="w-full p-3 border rounded-lg mb-3" onChange={handleChange} required />
                                <input type="email" name="email" placeholder="Email Address" className="w-full p-3 border rounded-lg mb-3" onChange={handleChange} required />
                                <input type="password" name="password" placeholder="Password" className="w-full p-3 border rounded-lg mb-3" onChange={handleChange} required />
                                <input type="password" name="confirmPassword" placeholder="Confirm Password" className="w-full p-3 border rounded-lg mb-3" onChange={handleChange} required />
                                <select name="role" className="w-full p-3 border rounded-lg mb-3" onChange={handleChange} required>
                                    <option value="" disabled hidden>
                                        Select Role
                                    </option>
                                    <option value="graduated">Graduated</option>
                                    <option value="undergraduated">Undergraduated</option>
                                    <option value="professor">Professor</option>
                                    <option value="admin">Admin</option>
                                    <option value="teaching_assistant">Teaching Assistant</option>
                                </select>
                                {error && <p className="text-red-500">{error}</p>}
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    className="w-full py-3 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 transition-all"
                                    type="submit"
                                >
                                    Register
                                </motion.button>
                            </motion.form>
                        ) : (
                            <motion.form
                                key="login"
                                initial={{ opacity: 0, x: -100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 100 }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="w-full"
                                onSubmit={handleSubmit}
                            >
                                <h2 className="text-2xl font-bold text-gray-800 text-center mb-4">Welcome Back</h2>
                                <input type="email" name="email" placeholder="Email Address" className="w-full p-3 border rounded-lg mb-3" onChange={handleChange} required />
                                <input type="password" name="password" placeholder="Password" className="w-full p-3 border rounded-lg mb-3" onChange={handleChange} required />
                                {error && <p className="text-red-500">{error}</p>}
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-all"
                                    type="submit"
                                >
                                    Login
                                </motion.button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
