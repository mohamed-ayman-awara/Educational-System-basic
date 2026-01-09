/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { User, LogOut, Menu } from "lucide-react";

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(window.innerWidth >= 768); // Sidebar is open by default on large screens

    // Close sidebar on window resize if it's a small screen
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setIsOpen(false); // Close sidebar on small screens
            } else {
                setIsOpen(true); // Keep open on large screens
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const links = [
        { name: "Profile", path: "/profile", icon: <User size={24} /> },
        { name: "Logout", path: "/login", icon: <LogOut size={24} /> },
    ];

    return (
        <div className="flex h-screen my-[70px] fixed left-0 w-[200px] z-20" >
            {/* Sidebar Toggle Button (For Small Screens Only) */}
            <button
                className="md:hidden p-3 text-gray-800 absolute top-[-60px]"
                onClick={() => setIsOpen(!isOpen)}
            >
                <Menu size={28} />
            </button>

            {/* Sidebar */}
            <AnimatePresence>
                {isOpen && (
                    <motion.aside
                        initial={{ x: "-100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "-100%" }}
                        transition={{ type: "tween", duration: 0.3 }}
                        className="fixed top-0 left-0 w-60 h-full text-gray-900 bg-white shadow-lg flex flex-col items-center pt-10 md:relative md:w-60"
                    >
                        {/* Close Button (For Small Screens) */}
                        <button
                            className="absolute top-5 right-5 text-red-500 md:hidden"
                            onClick={() => setIsOpen(false)}
                        >
                            ✖
                        </button>

                        {/* Sidebar Links */}
                        <div className="flex flex-col gap-6 w-full">
                            {links.map((link, index) => (
                                <motion.div
                                    key={link.name}
                                    className="flex items-center gap-3 px-6 py-3 hover:bg-gray-800 hover:text-white rounded-md cursor-pointer"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * index }}
                                    // onClick={() => setIsOpen(false)}
                                >
                                    {link.icon}
                                    <Link to={link.path} className="text-lg">
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Sidebar;
