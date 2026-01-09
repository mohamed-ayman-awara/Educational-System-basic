/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";

const ShowCourses = () => {
    const [courses, setCourses] = useState([
        { id: 1, name: "Web Development" },
        { id: 2, name: "Data Science" },
        { id: 3, name: "Machine Learning" },
    ]);

    const [editingCourse, setEditingCourse] = useState(null);
    const [newCourseName, setNewCourseName] = useState("");

    const handleEdit = (course) => {
        setEditingCourse(course);
        setNewCourseName(course.name);
    };

    const handleSaveEdit = () => {
        setCourses(
            courses.map((course) =>
                course.id === editingCourse.id ? { ...course, name: newCourseName } : course
            )
        );
        setEditingCourse(null);
    };

    const handleDelete = (id) => {
        setCourses(courses.filter((course) => course.id !== id));
    };

    return (
        <div className="flex justify-center sectionHeight bg-gray-100 p-6">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-4xl bg-white shadow-xl rounded-lg p-6"
            >
                <h2 className="text-2xl font-bold mb-4 text-center">Courses List</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white border border-gray-300 rounded-md">
                        <thead>
                            <tr className="bg-blue-500 text-white">
                                <th className="px-6 py-3 text-left">Course Name</th>
                                <th className="px-6 py-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {courses.map((course) => (
                                <motion.tr
                                    key={course.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="border-t border-gray-200 hover:bg-gray-100 transition-all"
                                >
                                    <td className="px-6 py-3">{course.name}</td>
                                    <td className="px-6 py-3 flex justify-center gap-4">
                                        <button
                                            onClick={() => handleEdit(course)}
                                            className="text-blue-500 hover:text-blue-700"
                                        >
                                            <Pencil size={20} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(course.id)}
                                            className="text-red-500 hover:text-red-700"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            {/* Edit Modal */}
            {editingCourse && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50"
                >
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-bold mb-4">Edit Course</h2>
                        <input
                            type="text"
                            value={newCourseName}
                            onChange={(e) => setNewCourseName(e.target.value)}
                            className="border border-gray-300 p-2 w-full rounded-md"
                        />
                        <div className="flex justify-end mt-4">
                            <button
                                onClick={() => setEditingCourse(null)}
                                className="px-4 py-2 mr-2 bg-gray-500 text-white rounded-md"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSaveEdit}
                                className="px-4 py-2 bg-blue-500 text-white rounded-md"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default ShowCourses;