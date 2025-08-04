import React from 'react';

const StatsCard = ({ title, value, icon, color }) => {
    return (
        <div className={`p-6 rounded-xl shadow-lg ${color} text-white transform hover:scale-105 transition-transform duration-300`}>
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold">{title}</h2>
                    <p className="text-3xl font-bold">{value || 0}</p>
                </div>
                <span className="text-4xl">{icon}</span>
            </div>
        </div>
    );
};

export default StatsCard;