/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Upload, Trash, Eye } from "lucide-react";

const MaterialPage = () => {
    const [materials, setMaterials] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedMaterial, setSelectedMaterial] = useState(null);

    const handleUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            const newMaterial = {
                id: materials.length + 1,
                name: file.name,
                type: file.type,
                url: URL.createObjectURL(file),
            };
            setMaterials([...materials, newMaterial]);
        }
    };

    const handleDelete = (id) => {
        setMaterials(materials.filter((item) => item.id !== id));
    };

    const handleShowMaterial = (material) => {
        setSelectedMaterial(material);
        setShowModal(true);
    };

    return (
        <div className="flex flex-col items-center p-6 bg-gray-100 min-h-screen">
            <h1 className="text-3xl font-bold text-gray-700 mb-6">Material Uploads</h1>
            <div className="mb-4">
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md flex items-center gap-2"
                    onClick={() => document.getElementById("fileInput").click()}
                >
                    <Upload /> Upload File
                </motion.button>
                <input type="file" id="fileInput" className="hidden" onChange={handleUpload} />
            </div>

            <div className="w-full max-w-4xl">
                {materials.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {materials.map((material) => (
                            <motion.div
                                key={material.id}
                                whileHover={{ scale: 1.05 }}
                                className="p-4 bg-white shadow-lg rounded-lg flex flex-col"
                            >
                                <p className="text-lg font-semibold text-gray-800 truncate">{material.name}</p>
                                <div className="flex justify-between mt-2">
                                    <motion.button
                                        className="bg-green-500 text-white px-4 py-2 rounded-md flex items-center gap-2"
                                        onClick={() => handleShowMaterial(material)}
                                    >
                                        <Eye /> View
                                    </motion.button>
                                    <motion.button
                                        className="bg-red-500 text-white px-4 py-2 rounded-md flex items-center gap-2"
                                        onClick={() => handleDelete(material.id)}
                                    >
                                        <Trash /> Delete
                                    </motion.button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500">No materials uploaded yet.</p>
                )}
            </div>

            {showModal && selectedMaterial && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="bg-white p-6 rounded-lg shadow-lg w-[90%] md:w-[600px]"
                    >
                        <h2 className="text-xl font-bold mb-4">{selectedMaterial.name}</h2>
                        {selectedMaterial.type.includes("image") && (
                            <img src={selectedMaterial.url} alt={selectedMaterial.name} className="w-full h-auto rounded-lg" />
                        )}
                        {selectedMaterial.type.includes("video") && (
                            <video controls className="w-full h-auto rounded-lg">
                                <source src={selectedMaterial.url} type={selectedMaterial.type} />
                            </video>
                        )}
                        {selectedMaterial.type.includes("pdf") && (
                            <iframe src={selectedMaterial.url} className="w-full h-80 rounded-lg"></iframe>
                        )}
                        <div className="flex justify-end mt-4">
                            <button
                                onClick={() => setShowModal(false)}
                                className="px-4 py-2 bg-gray-400 text-white rounded-lg"
                            >
                                Close
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default MaterialPage;
