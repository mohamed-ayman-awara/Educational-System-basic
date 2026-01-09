/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { useNavigate } from "react-router-dom";
import '../App.css'
const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="sectionHeight relative flex flex-col items-center justify-center  bg-gradient-to-r from-gray-700 via-zinc-600 to-gray-900 text-white overflow-hidden">
            {/* Background Animation */}
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ duration: 2 }}
                className="absolute inset-0 bg-radial-gradient opacity-30"
            />

            {/* Floating Particles */}
            <motion.div 
                animate={{ y: [0, -30, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-16 left-10 w-28 h-28 bg-blue-300 rounded-full opacity-40 blur-lg"
            />
            <motion.div 
                animate={{ y: [0, 30, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-32 right-16 w-36 h-36 bg-purple-400 rounded-full opacity-30 blur-xl"
            />

            {/* Animated Hero Section */}
            <motion.div 
                initial={{ opacity: 0, y: -50 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 1 }}
                className="text-center"
            >
                <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
                    Welcome to
                </h1>
                <h1 className="text-5xl md:text-7xl font-extrabold mt-3 text-yellow-300 drop-shadow-lg">
                    <Typewriter 
                        options={{
                            strings: ["Course Management", "Student Portal", "Learning System"],
                            autoStart: true,
                            loop: true,
                        }}
                    />
                </h1>
            </motion.div>

            {/* Animated Buttons */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                <motion.button 
                    whileHover={{ scale: 1.15, rotate: 5 }} 
                    whileTap={{ scale: 0.95 }} 
                    onClick={() => navigate("/courses")}
                    className="px-8 py-4 text-lg font-semibold bg-green-500 rounded-xl shadow-xl hover:bg-green-600 transition-all duration-300"
                >
                    Manage Courses
                </motion.button>

                <motion.button 
                    whileHover={{ scale: 1.15, rotate: -5 }} 
                    whileTap={{ scale: 0.95 }} 
                    onClick={() => navigate("/students")}
                    className="px-8 py-4 text-lg font-semibold bg-yellow-500 rounded-xl shadow-xl hover:bg-yellow-600 transition-all duration-300"
                >
                    Manage Students
                </motion.button>

                <motion.button 
                    whileHover={{ scale: 1.15, rotate: 5 }} 
                    whileTap={{ scale: 0.95 }} 
                    onClick={() => navigate("/materials")}
                    className="px-8 py-4 text-lg font-semibold bg-blue-500 rounded-xl shadow-xl hover:bg-blue-600 transition-all duration-300"
                >
                    Upload Materials
                </motion.button>
            </div>

            {/* Floating Waves Animation */}
            <motion.div 
                initial={{ y: 50, opacity: 0 }} 
                animate={{ y: 0, opacity: 1 }} 
                transition={{ duration: 2 }}
                className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-gray-800 to-transparent opacity-50"
            ></motion.div>
        </div>
    );
};

export default Home;
