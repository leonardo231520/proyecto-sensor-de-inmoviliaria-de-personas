import React from 'react';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    LineElement,
    PointElement,
    LinearScale,
    TimeScale,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import 'chartjs-adapter-date-fns';

ChartJS.register(LineElement, PointElement, LinearScale, TimeScale, Title, Tooltip, Legend);

const MetricChart = ({ title, data, stats, color }) => {
    const chartData = {
        datasets: [
            {
                label: 'Detecciones Reales',
                data: data.map((d) => ({ x: new Date(d.created_at), y: d.value || 0 })),
                borderColor: 'rgba(255, 99, 132, 0.8)',
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                fill: true,
                tension: 0.4,
                pointRadius: 2,
            },
            {
                label: title,
                data: data.map((d) => ({ x: new Date(d.created_at), y: stats[title.toLowerCase().replace(' ', '_')] || 0 })),
                borderColor: color,
                backgroundColor: color,
                fill: false,
                borderDash: [5, 5],
                pointRadius: 0,
            },
        ],
    };

    const options = {
        responsive: true,
        scales: {
            x: {
                type: 'time',
                time: {
                    unit: 'minute',
                },
                title: {
                    display: true,
                    text: 'Fecha y Hora',
                },
            },
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Valor',
                },
            },
        },
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: title,
                font: {
                    size: 18,
                },
            },
        },
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <Line data={chartData} options={options} />
        </div>
    );
};

export default MetricChart;