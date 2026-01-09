/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { PlusCircle, Edit, Trash, Upload, Eye } from "lucide-react";

const Courses = () => {
    const [showModal, setShowModal] = useState(null);
    const [courseName, setCourseName] = useState("");
    const navigate = useNavigate();

    const handleShowCourses = () => {
        console.log("Show Courses Clicked");
        navigate("/show-courses");
    };

    const handleAddCourse = () => {
        console.log("Add Course Clicked");
        setShowModal("add");
    };

    const handleEditCourse = () => {
        console.log("Edit Course Clicked");
        setShowModal("edit");
    };

    const handleDeleteCourse = () => {
        console.log("Delete Course Clicked");
        setShowModal("delete");
    };

    const handleUploadFile = () => {
        console.log("Upload File Clicked");
        document.getElementById("fileInput").click();
    };

    return (
        <div className="flex flex-col items-center min-h-screen bg-gray-100 p-4 md:p-6">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-700 mb-6 text-center">
                Course Management
            </h1>

            {/* Buttons Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-2xl">
                {[
                    { onClick: handleShowCourses, color: "bg-blue-600", icon: <Eye />, text: "Show Courses" },
                    { onClick: handleAddCourse, color: "bg-green-600", icon: <PlusCircle />, text: "Add Course" },
                    { onClick: handleEditCourse, color: "bg-yellow-500", icon: <Edit />, text: "Edit Course" },
                    { onClick: handleDeleteCourse, color: "bg-red-600", icon: <Trash />, text: "Delete Course" },
                    { onClick: handleUploadFile, color: "bg-purple-600", icon: <Upload />, text: "Upload File" },
                ].map(({ onClick, color, icon, text }, index) => (
                    <motion.button
                        key={index}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onClick}
                        className={`h-16 md:h-20 text-white px-4 py-2 rounded-lg shadow-md flex items-center justify-center gap-2 ${color} w-full`}
                    >
                        {icon} <span className="text-sm md:text-base">{text}</span>
                    </motion.button>
                ))}
            </div>

            {/* Hidden File Input for Upload */}
            <input type="file" id="fileInput" className="hidden" onChange={(e) => console.log("File Selected:", e.target.files[0])} />

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm sm:max-w-md"
                    >
                        <h2 className="text-xl font-bold mb-4">
                            {showModal === "add" && "Add Course"}
                            {showModal === "edit" && "Edit Course"}
                            {showModal === "delete" && "Delete Course"}
                        </h2>

                        {showModal !== "delete" ? (
                            <input
                                type="text"
                                className="w-full p-2 border rounded-lg"
                                placeholder="Course Name"
                                value={courseName}
                                onChange={(e) => setCourseName(e.target.value)}
                            />
                        ) : (
                            <p>Are you sure you want to delete this course?</p>
                        )}

                        <div className="flex justify-end gap-2 mt-4">
                            <button
                                onClick={() => setShowModal(null)}
                                className="px-4 py-2 bg-gray-400 text-white rounded-lg"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    console.log("Confirmed:", showModal, courseName);
                                    setShowModal(null);
                                }}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                            >
                                Confirm
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Courses;
