/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Edit, Trash, PlusCircle, X } from "lucide-react";

const Grades = () => {
    const [students, setStudents] = useState([
        { id: 1, course: "Math", name: "John Doe", studentId: "S1001", mark: 90, grade: "A" },
        { id: 2, course: "Science", name: "Jane Smith", studentId: "S1002", mark: 85, grade: "B+" },
        { id: 3, course: "History", name: "Alice Brown", studentId: "S1003", mark: 78, grade: "C+" },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [newStudent, setNewStudent] = useState({
        course: "",
        name: "",
        studentId: "",
        mark: "",
        grade: "",
    });

    const [editStudent, setEditStudent] = useState(null);

    // Handle Add Input Change
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewStudent({ ...newStudent, [name]: value });
    };

    // Handle Edit Input Change
    const handleEditInputChange = (e) => {
        const { name, value } = e.target;
        setEditStudent({ ...editStudent, [name]: value });
    };

    // Add New Student
    const handleAddGrade = () => {
        if (!newStudent.course || !newStudent.name || !newStudent.studentId || !newStudent.mark || !newStudent.grade) {
            alert("Please fill in all fields!");
            return;
        }

        const newEntry = { ...newStudent, id: students.length + 1 };
        setStudents([...students, newEntry]);
        setNewStudent({ course: "", name: "", studentId: "", mark: "", grade: "" });
        setIsModalOpen(false);
    };

    // Open Edit Modal
    const handleEdit = (student) => {
        setEditStudent(student);
        setIsEditModalOpen(true);
    };

    // Save Edited Student
    const handleSaveEdit = () => {
        setStudents(students.map((s) => (s.id === editStudent.id ? editStudent : s)));
        setIsEditModalOpen(false);
    };

    // Delete Student
    const handleDelete = (id) => {
        setStudents(students.filter(student => student.id !== id));
    };

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">Grades Management</h1>

            {/* Add Grade Button */}
            <div className="flex justify-end mb-4">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsModalOpen(true)}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-md"
                >
                    <PlusCircle size={18} /> Add Grade
                </motion.button>
            </div>

            {/* Table View for Larger Screens */}
            <div className="hidden md:block">
                <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
                    <thead className="bg-blue-600 text-white">
                        <tr>
                            <th className="p-3">Course Name</th>
                            <th className="p-3">Student Name</th>
                            <th className="p-3">Student ID</th>
                            <th className="p-3">Mark</th>
                            <th className="p-3">Grade</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((student) => (
                            <tr key={student.id} className="border-b hover:bg-gray-200">
                                <td className="p-3 text-center">{student.course}</td>
                                <td className="p-3 text-center">{student.name}</td>
                                <td className="p-3 text-center">{student.studentId}</td>
                                <td className="p-3 text-center">{student.mark}</td>
                                <td className="p-3 text-center">{student.grade}</td>
                                <td className="p-3 flex justify-center gap-3">
                                    <motion.button whileHover={{ scale: 1.1 }} onClick={() => handleEdit(student)} className="text-blue-500">
                                        <Edit />
                                    </motion.button>
                                    <motion.button whileHover={{ scale: 1.1 }} onClick={() => handleDelete(student.id)} className="text-red-500">
                                        <Trash />
                                    </motion.button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add Grade Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 flex items-center justify-center bg-zinc-950/90 bg-opacity-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                        <h2 className="text-lg font-semibold mb-4">Add Grade</h2>

                        <div className="space-y-3">
                            <input type="text" name="course" placeholder="Course Name" value={newStudent.course} onChange={handleInputChange} className="w-full p-2 border rounded" />
                            <input type="text" name="name" placeholder="Student Name" value={newStudent.name} onChange={handleInputChange} className="w-full p-2 border rounded" />
                            <input type="text" name="studentId" placeholder="Student ID" value={newStudent.studentId} onChange={handleInputChange} className="w-full p-2 border rounded" />
                            <input type="number" name="mark" placeholder="Mark" value={newStudent.mark} onChange={handleInputChange} className="w-full p-2 border rounded" />
                            <input type="text" name="grade" placeholder="Grade" value={newStudent.grade} onChange={handleInputChange} className="w-full p-2 border rounded" />
                        </div>

                        <div className="flex justify-end gap-3 mt-4">
                            <button onClick={() => setIsModalOpen(false)} className="bg-gray-400 text-white px-4 py-2 rounded">Cancel</button>
                            <button onClick={handleAddGrade} className="bg-blue-600 text-white px-4 py-2 rounded">Add</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Grade Modal */}
            {isEditModalOpen && (
                <div className="fixed inset-0 flex items-center justify-center bg-zinc-950/90 bg-opacity-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                        <h2 className="text-lg font-semibold mb-4">Edit Grade</h2>

                        <div className="space-y-3">
                            <input type="text" name="course" value={editStudent.course} onChange={handleEditInputChange} className="w-full p-2 border rounded" />
                            <input type="text" name="name" value={editStudent.name} onChange={handleEditInputChange} className="w-full p-2 border rounded" />
                            <input type="number" name="mark" value={editStudent.mark} onChange={handleEditInputChange} className="w-full p-2 border rounded" />
                            <input type="text" name="grade" value={editStudent.grade} onChange={handleEditInputChange} className="w-full p-2 border rounded" />
                        </div>

                        <div className="flex justify-end gap-3 mt-4">
                            <button onClick={() => setIsEditModalOpen(false)} className="bg-gray-400 text-white px-4 py-2 rounded">Cancel</button>
                            <button onClick={handleSaveEdit} className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Grades;
