/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { motion } from "framer-motion";
import { PlusCircle, Edit, Trash, Upload } from "lucide-react";

const CoursePage = () => {
    const [courses, setCourses] = useState([]);
    const [showModal, setShowModal] = useState(null);
    const [courseName, setCourseName] = useState("");
    const [editingIndex, setEditingIndex] = useState(null);
    const [uploadedFiles, setUploadedFiles] = useState([]);

    // Add New Course
    const handleAddCourse = () => {
        if (courseName.trim()) {
            setCourses([...courses, { name: courseName }]);
            setCourseName("");
            setShowModal(null);
        }
    };

    // Edit Course
    const handleEditCourse = () => {
        if (courseName.trim()) {
            const updatedCourses = [...courses];
            updatedCourses[editingIndex].name = courseName;
            setCourses(updatedCourses);
            setCourseName("");
            setEditingIndex(null);
            setShowModal(null);
        }
    };

    // Delete Course
    const handleDeleteCourse = (index) => {
        setCourses(courses.filter((_, i) => i !== index));
    };

    // Upload File
    const handleUpload = (event) => {
        const files = Array.from(event.target.files);
        const newFiles = files.map(file => ({
            name: file.name,
            url: URL.createObjectURL(file)
        }));
        setUploadedFiles([...uploadedFiles, ...newFiles]);
    };

    return (
        <div className="flex flex-col items-center bg-gray-100 p-6 sectionHeight">
            <h1 className="text-3xl font-bold text-gray-700 text-center">Course Management</h1>

            {/* Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mt-6">
                <motion.button 
                    whileHover={{ scale: 1.05 }} 
                    whileTap={{ scale: 0.95 }} 
                    onClick={() => setShowModal("add")}
                    className="h-14 bg-green-600 text-white px-6 py-3 rounded-lg shadow-md flex items-center gap-2 text-lg w-full sm:w-auto"
                >
                    <PlusCircle size={20} /> Add Course
                </motion.button>

                <motion.label 
                    whileHover={{ scale: 1.05 }} 
                    whileTap={{ scale: 0.95 }} 
                    className="h-14 cursor-pointer bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md flex items-center gap-2 text-lg w-full sm:w-auto"
                >
                    <Upload size={20} /> Upload File
                    <input 
                        type="file" 
                        className="hidden" 
                        accept=".pdf,.jpg,.png,.mp4,.pptx" 
                        onChange={handleUpload} 
                    />
                </motion.label>
            </div>

            {/* Show Table Only If There Are Courses or Files */}
            {(courses.length > 0 || uploadedFiles.length > 0) && (
                <div className="mt-6 w-full max-w-4xl overflow-x-auto">
                    <table className="w-full bg-white rounded-lg shadow-md">
                        <thead className="bg-gray-200 text-gray-700">
                            <tr>
                                <th className="p-3 text-left">Course / File Name</th>
                                <th className="p-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {courses.map((course, index) => (
                                <tr key={index} className="border-b">
                                    <td className="p-3">{course.name}</td>
                                    <td className="p-3 flex justify-center gap-2">
                                        <motion.button 
                                            whileHover={{ scale: 1.1 }} 
                                            whileTap={{ scale: 0.9 }} 
                                            className="bg-yellow-500 text-white p-2 rounded"
                                            onClick={() => {
                                                setCourseName(course.name);
                                                setEditingIndex(index);
                                                setShowModal("edit");
                                            }}
                                        >
                                            <Edit size={18} />
                                        </motion.button>
                                        <motion.button 
                                            whileHover={{ scale: 1.1 }} 
                                            whileTap={{ scale: 0.9 }} 
                                            className="bg-red-500 text-white p-2 rounded"
                                            onClick={() => handleDeleteCourse(index)}
                                        >
                                            <Trash size={18} />
                                        </motion.button>
                                    </td>
                                </tr>
                            ))}

                            {uploadedFiles.map((file, index) => (
                                <tr key={index + courses.length} className="border-b">
                                    <td 
                                        className="p-3 text-blue-600 cursor-pointer hover:underline" 
                                        onClick={() => window.open(file.url, "_blank")}
                                    >
                                        {file.name}
                                    </td>
                                    <td className="p-3 flex justify-center">
                                        <motion.button 
                                            whileHover={{ scale: 1.1 }} 
                                            whileTap={{ scale: 0.9 }} 
                                            className="bg-red-500 text-white p-2 rounded"
                                            onClick={() => 
                                                setUploadedFiles(uploadedFiles.filter((_, i) => i !== index))
                                            }
                                        >
                                            <Trash size={18} />
                                        </motion.button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center w-full z-50 bg-black/50">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }} 
                        animate={{ opacity: 1, scale: 1 }} 
                        exit={{ opacity: 0, scale: 0.8 }} 
                        className="bg-white p-6 rounded-lg shadow-lg w-11/12 sm:w-96"
                    >
                        <h2 className="text-xl font-bold mb-4 text-center">
                            {showModal === "add" ? "Add Course" : "Edit Course"}
                        </h2>

                        <input
                            type="text"
                            className="w-full p-2 border rounded-lg"
                            placeholder="Enter Course Name"
                            value={courseName}
                            onChange={(e) => setCourseName(e.target.value)}
                        />

                        <div className="flex justify-end gap-2 mt-4">
                            <button
                                onClick={() => setShowModal(null)}
                                className="px-4 py-2 bg-gray-400 text-white rounded-lg"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={showModal === "add" ? handleAddCourse : handleEditCourse}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                            >
                                {showModal === "add" ? "Add" : "Save"}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default CoursePage;
