import React from 'react';
import { Activity, Heart, TrendingUp } from 'lucide-react';

const vitals = [
    {
        icon: Activity,
        label: 'Blood Pressure',
        value: 'No readings yet.',
        color: 'text-red-500',
        bg: 'bg-red-50',
    },
    {
        icon: Heart,
        label: 'Heart Rate',
        value: 'No readings yet.',
        color: 'text-pink-500',
        bg: 'bg-pink-50',
    },
    {
        icon: TrendingUp,
        label: 'Blood Glucose',
        value: 'No readings yet.',
        color: 'text-blue-500',
        bg: 'bg-blue-50',
    },
];

export const Vitals: React.FC = () => {
    return (
        <div className="mb-8">
            <h2 className="text-lg font-bold text-dark mb-4">Vitals at a Glance</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {vitals.map((vital, index) => (
                    <div key={index} className="bg-white p-5 rounded-2xl border border-gray-100 flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <vital.icon size={20} className={vital.color} />
                                <span className="font-semibold text-dark">{vital.label}</span>
                            </div>
                            <button className="text-xs font-medium text-teal-600 hover:underline">View All</button>
                        </div>
                        <p className="text-gray-400 text-sm">{vital.value}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};
