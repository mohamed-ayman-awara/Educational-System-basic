/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { motion } from "framer-motion";
import { PlusCircle, Edit, Trash } from "lucide-react";

const Students = () => {
    const [students, setStudents] = useState([
        { name: "Ahmed Mohamed", course: "React.js" },
        { name: "Sarah Ali", course: "Node.js" },
        { name: "Khaled Hassan", course: "MongoDB" },
        { name: "Laila Samir", course: "Express.js" },
        { name: "Omar Nabil", course: "MERN Stack" },
    ]);
    const [showModal, setShowModal] = useState(null);
    const [studentName, setStudentName] = useState("");
    const [courseName, setCourseName] = useState("");
    const [editIndex, setEditIndex] = useState(null);

    const handleAddStudent = () => {
        setShowModal("add");
        setStudentName("");
        setCourseName("");
    };

    const handleEditStudent = (index) => {
        setEditIndex(index);
        setStudentName(students[index].name);
        setCourseName(students[index].course);
        setShowModal("edit");
    };

    const handleDeleteStudent = (index) => {
        setStudents(students.filter((_, i) => i !== index));
    };

    const handleSubmit = () => {
        if (showModal === "add") {
            setStudents([...students, { name: studentName, course: courseName }]);
        } else if (showModal === "edit") {
            const updatedStudents = [...students];
            updatedStudents[editIndex] = { name: studentName, course: courseName };
            setStudents(updatedStudents);
        }
        setShowModal(null);
    };

    return (
        <div className="flex flex-col items-center min-h-screen bg-gray-100 p-4 md:p-6">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-700 mb-6 text-center">
                Student Management
            </h1>

            {/* Buttons */}
            <div className="flex gap-4 mb-6">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAddStudent}
                    className="h-16 md:h-20 w-40 md:w-48 bg-green-600 text-white rounded-lg shadow-md flex items-center justify-center gap-2"
                >
                    <PlusCircle /> Add Student
                </motion.button>
            </div>

            {/* Students Table */}
            <div className="w-full max-w-3xl overflow-x-auto">
                <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
                    <thead className="bg-blue-600 text-white">
                        <tr>
                            <th className="p-4 text-left">Student Name</th>
                            <th className="p-4 text-left">Course Name</th>
                            <th className="p-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.length > 0 ? (
                            students.map((student, index) => (
                                <motion.tr
                                    key={index}
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="border-b"
                                >
                                    <td className="p-4">{student.name}</td>
                                    <td className="p-4">{student.course}</td>
                                    <td className="p-4 flex justify-center gap-3">
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                            onClick={() => handleEditStudent(index)}
                                            className="p-2 bg-yellow-500 text-white rounded-md"
                                        >
                                            <Edit size={18} />
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                            onClick={() => handleDeleteStudent(index)}
                                            className="p-2 bg-red-600 text-white rounded-md"
                                        >
                                            <Trash size={18} />
                                        </motion.button>
                                    </td>
                                </motion.tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" className="p-4 text-center text-gray-500">
                                    No students added yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm"
                    >
                        <h2 className="text-xl font-bold mb-4">
                            {showModal === "add" ? "Add Student" : "Edit Student"}
                        </h2>

                        <input
                            type="text"
                            className="w-full p-2 border rounded-lg mb-3"
                            placeholder="Student Name"
                            value={studentName}
                            onChange={(e) => setStudentName(e.target.value)}
                        />
                        <input
                            type="text"
                            className="w-full p-2 border rounded-lg"
                            placeholder="Course Name"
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
                                onClick={handleSubmit}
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

export default Students;
