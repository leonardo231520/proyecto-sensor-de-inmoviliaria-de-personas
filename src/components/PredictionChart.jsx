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

const PredictionChart = ({ detections }) => {
    const data = {
        labels: detections.map((d) => new Date(d.created_at)),
        datasets: [
            {
                label: 'Detecciones',
                data: detections.map((d) => d.value),
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.2)',
                fill: true,
                tension: 0.4,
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
                ticks: {
                    stepSize: 1,
                },
            },
        },
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Detecciones del Sensor PIR',
            },
        },
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-md">
            <Line data={data} options={options} />
        </div>
    );
};

export default PredictionChart;