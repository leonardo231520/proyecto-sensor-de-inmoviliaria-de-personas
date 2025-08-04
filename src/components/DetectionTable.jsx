import React from 'react';

const DetectionTable = ({ detections }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-semibold text-primary mb-4">Detecciones</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="py-3 px-4 border-b text-left text-gray-600">ID</th>
                            <th className="py-3 px-4 border-b text-left text-gray-600">Detection ID</th>
                            <th className="py-3 px-4 border-b text-left text-gray-600">Tiempo (ms)</th>
                            <th className="py-3 px-4 border-b text-left text-gray-600">Valor</th>
                            <th className="py-3 px-4 border-b text-left text-gray-600">Fecha Creación</th>
                        </tr>
                    </thead>
                    <tbody>
                        {detections.map((detection) => (
                            <tr key={detection.id} className="hover:bg-gray-50">
                                <td className="py-3 px-4 border-b">{detection.id}</td>
                                <td className="py-3 px-4 border-b">{detection.detection_id}</td>
                                <td className="py-3 px-4 border-b">{detection.time}</td>
                                <td className="py-3 px-4 border-b">{detection.value}</td>
                                <td className="py-3 px-4 border-b">{detection.created_at}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DetectionTable;