/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Menu, X, Search, User } from "lucide-react";
import logo from "../../assets/images/logo.png";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState("");
    const [search, setSearch] = useState("");

    const user = {
        name: "Mohamed Ayman",
        avatar: "", 
    };

    const links = [
        { name: "Home", path: "/" },
        { name: "Students", path: "/students" },
        { name: "Courses", path: "/courses" },
        { name: "Material", path: "/material" },
        { name: "Grades", path: "/grades" },
    ];

    return (
        <nav className="bg-white shadow-md px-6 py-4 fixed top-0 w-full h-[70px] z-10">
            <div className="flex lg:justify-between justify-center items-center">
                
                {/* Logo & Name */}
                <div className="flex items-center gap-2 ">
                    <img src={logo} alt="Logo" className="w-10 h-10" />
                    <span className="text-xl font-bold text-gray-800">FCAI System</span>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex gap-10">
                    {links.map((link) => (
                        <motion.div
                            key={link.name}
                            className="relative"
                            whileHover={{ scale: 1.1 }}
                            onMouseEnter={() => setActive(link.name)}
                            onMouseLeave={() => setActive("")}
                        >
                            <Link
                                to={link.path}
                                className="text-gray-700 font-medium hover:text-blue-600 transition duration-300 py-10"
                            >
                                {link.name}
                            </Link>
                            {active === link.name && (
                                <motion.div
                                    className="absolute left-0 w-full h-1 bg-blue-500 rounded"
                                    layoutId="underline"
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 5 }}
                                />
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Search Bar & User Info */}
                <div className="hidden md:flex items-center gap-4">
                    {/* User Info */}
                    <div className="flex items-center gap-2">
                        <User size={24} className="text-gray-700" />
                        <span className="font-medium text-gray-800">{user.name}</span>
                    </div>


                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="px-4 py-2 border rounded-full text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <Search size={20} className="absolute right-3 top-2 text-gray-500" />
                    </div>

                    
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} className="text-red-600" /> : <Menu size={28} className="text-gray-800 absolute right-5 top-5 " />}
                </button>
            </div>

            {/* Mobile Navigation Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "tween", duration: 0.3 }}
                        className="fixed top-0 right-0 w-3/4 h-full bg-gray-100 shadow-lg md:hidden flex flex-col items-center pt-20"
                    >
                        {/* Close Button */}
                        <button
                            className="absolute top-5 right-5 text-red-600"
                            onClick={() => setIsOpen(false)}
                        >
                            <X size={32} />
                        </button>

                        {/* User Info (Mobile) */}
                        <div className="mt-6 flex items-center gap-2 mb-7">
                            <User size={24} className="text-gray-700" />
                            <span className="font-medium text-gray-800">{user.name}</span>
                        </div>
                        {/* Search Bar */}
                        <div className="relative w-3/4 mb-6">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full px-4 py-2 border rounded-full text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <Search size={20} className="absolute right-3 top-2 text-gray-500" />
                        </div>

                        {/* Mobile Links */}
                        {links.map((link, index) => (
                            <motion.div
                                key={link.name}
                                className="relative my-4"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * index }}
                                onClick={() => setIsOpen(false)}
                            >
                                <Link
                                    to={link.path}
                                    className="text-gray-700 font-medium text-lg hover:text-blue-600 transition duration-300"
                                >
                                    {link.name}
                                </Link>
                            </motion.div>
                        ))}

                        
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
