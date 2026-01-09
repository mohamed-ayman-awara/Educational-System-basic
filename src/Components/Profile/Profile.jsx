/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Edit, Save, Upload } from "lucide-react";

const ProfilePage = () => {
    const [profile, setProfile] = useState({
        image: "/default-avatar.png", // Default image
        username: "john_doe",
        name: "John Doe",
        email: "john@example.com",
        age: 25,
        gender: "Male",
        password: "********",
    });

    const [editing, setEditing] = useState(false);

    const handleEditToggle = () => {
        setEditing(!editing);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setProfile({ ...profile, [name]: value });
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const imageURL = URL.createObjectURL(file);
            setProfile({ ...profile, image: imageURL });
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-200 to-gray-100 p-6">
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                transition={{ duration: 0.5 }} 
                className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md text-center"
            >
                {/* Profile Image */}
                <div className="relative w-32 h-32 mx-auto mb-6">
                    <motion.img 
                        key={profile.image} 
                        src={profile.image} 
                        alt="Profile" 
                        className="w-full h-full rounded-full object-cover border-4 border-gray-300 shadow-md"
                        initial={{ opacity: 0, scale: 0.8 }} 
                        animate={{ opacity: 1, scale: 1 }} 
                        transition={{ duration: 0.5 }}
                    />
                    {editing && (
                        <>
                            <label className="absolute bottom-2 right-2 bg-gray-800 text-white p-2 rounded-full cursor-pointer">
                                <Upload size={18} />
                                <input 
                                    type="file" 
                                    accept="image/*" 
                                    className="hidden" 
                                    onChange={handleImageUpload}
                                />
                            </label>
                        </>
                    )}
                </div>

                {/* User Info Form */}
                <div className="space-y-4">
                    {["username", "name", "email", "age"].map((field) => (
                        <div key={field} className="flex flex-col text-left">
                            <label className="font-semibold text-gray-600 capitalize">{field}</label>
                            <input 
                                type={field === "age" ? "number" : "text"} 
                                name={field} 
                                value={profile[field]} 
                                disabled={!editing} 
                                onChange={handleInputChange} 
                                className={`p-2 border rounded-lg focus:outline-none ${
                                    editing ? "border-blue-400" : "border-gray-300 bg-gray-100 cursor-not-allowed"
                                }`}
                            />
                        </div>
                    ))}

                    <div className="flex flex-col text-left">
                        <label className="font-semibold text-gray-600">Gender</label>
                        <select 
                            name="gender" 
                            value={profile.gender} 
                            disabled={!editing} 
                            onChange={handleInputChange} 
                            className={`p-2 border rounded-lg focus:outline-none ${
                                editing ? "border-blue-400" : "border-gray-300 bg-gray-100 cursor-not-allowed"
                            }`}
                        >
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="flex flex-col text-left">
                        <label className="font-semibold text-gray-600">Password</label>
                        <input 
                            type="password" 
                            name="password" 
                            value={profile.password} 
                            disabled
                            className="p-2 border border-gray-300 bg-gray-100 cursor-not-allowed rounded-lg"
                        />
                    </div>
                </div>

                {/* Action Buttons */}
                <motion.div className="mt-6">
                    {editing ? (
                        <motion.button 
                            whileHover={{ scale: 1.05 }} 
                            whileTap={{ scale: 0.95 }} 
                            onClick={handleEditToggle}
                            className="bg-green-500 text-white px-6 py-2 rounded-lg flex items-center justify-center gap-2"
                        >
                            <Save size={18} /> Save Changes
                        </motion.button>
                    ) : (
                        <motion.button 
                            whileHover={{ scale: 1.05 }} 
                            whileTap={{ scale: 0.95 }} 
                            onClick={handleEditToggle}
                            className="bg-blue-500 text-white px-6 py-2 rounded-lg flex items-center justify-center gap-2"
                        >
                            <Edit size={18} /> Edit Profile
                        </motion.button>
                    )}
                </motion.div>
            </motion.div>
        </div>
    );
};

export default ProfilePage;
