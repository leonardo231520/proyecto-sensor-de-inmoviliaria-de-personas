import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StatsCard from './StatsCard';
import DetectionTable from './DetectionTable';
import MetricChart from './MetricChart';

const Dashboard = () => {
    const [data, setData] = useState({ detections: [], stats: {} });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://localhost/SENSOR-PIR-DASHBOARD/sensor_pir_api/api.php');
                setData(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching data:', error);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-4xl font-bold text-center text-primary mb-8">Dashboard de Sensor PIR</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatsCard title="Media" value={data.stats.mean} icon="📊" color="bg-blue-500" />
                <StatsCard title="Mediana" value={data.stats.median} icon="📈" color="bg-green-500" />
                <StatsCard title="Desviación Estándar" value={data.stats.stddev} icon="📉" color="bg-yellow-500" />
                <StatsCard title="Predicción" value={data.stats.prediction} icon="🔮" color="bg-purple-500" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <MetricChart
                    title="Media"
                    data={data.detections}
                    stats={data.stats}
                    color="rgba(59, 130, 246, 0.5)"
                />
                <MetricChart
                    title="Mediana"
                    data={data.detections}
                    stats={data.stats}
                    color="rgba(16, 185, 129, 0.5)"
                />
                <MetricChart
                    title="Desviación Estándar"
                    data={data.detections}
                    stats={data.stats}
                    color="rgba(234, 179, 8, 0.5)"
                />
                <MetricChart
                    title="Predicción"
                    data={data.detections}
                    stats={data.stats}
                    color="rgba(139, 92, 246, 0.5)"
                />
            </div>
            <DetectionTable detections={data.detections} />
        </div>
    );
};

export default Dashboard;