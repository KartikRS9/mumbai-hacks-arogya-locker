import React, { useState } from 'react';
import { CheckCircle, Activity, Heart, Droplet } from 'lucide-react';

interface HealthScoreProps {
    score: number;
}

export const HealthScore: React.FC<HealthScoreProps> = ({ score }) => {
    const [hoveredMetric, setHoveredMetric] = useState<string | null>(null);

    const percentage = score;
    const circumference = 2 * Math.PI * 54;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    const healthMetrics = [
        { id: 'blood-pressure', label: 'Blood Pressure', value: 'Normal', icon: Activity, color: 'text-teal-500' },
        { id: 'heart-rate', label: 'Heart Rate', value: 'Normal', icon: Heart, color: 'text-red-500' },
        { id: 'oxygen', label: 'Blood Oxygen', value: '98%', icon: Droplet, color: 'text-blue-500' },
    ];

    const getStatusMessage = (score: number) => {
        if (score >= 90) return { text: "Excellent! Your vitals are looking great", color: "text-green-600" };
        if (score >= 70) return { text: "Good! Keep maintaining your health", color: "text-blue-600" };
        if (score >= 50) return { text: "Fair. Consider consulting a doctor", color: "text-orange-600" };
        return { text: "Please consult a healthcare provider", color: "text-red-600" };
    };

    const status = getStatusMessage(score);

    return (
        <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-dark mb-6">Your Health Score</h3>

            <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Circular Gauge */}
                <div className="relative flex-shrink-0">
                    <svg width="140" height="140" className="transform -rotate-90">
                        {/* Background circle */}
                        <circle
                            cx="70"
                            cy="70"
                            r="54"
                            fill="none"
                            stroke="#e5e7eb"
                            strokeWidth="12"
                        />
                        {/* Progress circle */}
                        <circle
                            cx="70"
                            cy="70"
                            r="54"
                            fill="none"
                            stroke="url(#gradient)"
                            strokeWidth="12"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            className="transition-all duration-1000 ease-out"
                        />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#17a286" />
                                <stop offset="100%" stopColor="#3b82f6" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-bold text-dark">{score}</span>
                        <span className="text-sm text-gray-500">/100</span>
                    </div>
                </div>

                {/* Status and Metrics */}
                <div className="flex-1 space-y-4">
                    <div>
                        <p className={`text-lg font-semibold ${status.color} mb-2`}>
                            {status.text}
                        </p>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <CheckCircle size={16} className="text-green-500" />
                            <span>All vitals within normal range</span>
                        </div>
                    </div>

                    {/* Health Metrics */}
                    <div className="grid grid-cols-1 gap-3 mt-4">
                        {healthMetrics.map((metric) => {
                            const Icon = metric.icon;
                            return (
                                <div
                                    key={metric.id}
                                    onMouseEnter={() => setHoveredMetric(metric.id)}
                                    onMouseLeave={() => setHoveredMetric(null)}
                                    className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all ${hoveredMetric === metric.id ? 'bg-white shadow-sm' : 'bg-white/50'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center ${metric.color}`}>
                                            <Icon size={18} />
                                        </div>
                                        <span className="text-sm font-medium text-dark">{metric.label}</span>
                                    </div>
                                    <span className="text-sm font-semibold text-gray-700">{metric.value}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};
