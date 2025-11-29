import React, { useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

// Mock data for 7 days
const bloodPressureData = [
    { day: 'Mon', systolic: 120, diastolic: 80 },
    { day: 'Tue', systolic: 122, diastolic: 82 },
    { day: 'Wed', systolic: 118, diastolic: 78 },
    { day: 'Thu', systolic: 125, diastolic: 83 },
    { day: 'Fri', systolic: 121, diastolic: 81 },
    { day: 'Sat', systolic: 119, diastolic: 79 },
    { day: 'Sun', systolic: 120, diastolic: 80 },
];

const heartRateData = [
    { day: 'Mon', bpm: 72 },
    { day: 'Tue', bpm: 75 },
    { day: 'Wed', bpm: 70 },
    { day: 'Thu', bpm: 78 },
    { day: 'Fri', bpm: 74 },
    { day: 'Sat', bpm: 71 },
    { day: 'Sun', bpm: 73 },
];

interface TooltipData {
    x: number;
    y: number;
    day: string;
    value: string;
}

export const VitalTrends: React.FC = () => {
    const [bpTooltip, setBpTooltip] = useState<TooltipData | null>(null);
    const [hrTooltip, setHrTooltip] = useState<TooltipData | null>(null);

    const createPath = (data: number[], min: number, max: number, height: number) => {
        const width = 600;
        const padding = 40;
        const graphWidth = width - padding * 2;
        const graphHeight = height - 60;

        const points = data.map((value, index) => {
            const x = padding + (index * graphWidth) / (data.length - 1);
            const y = height - 40 - ((value - min) / (max - min)) * graphHeight;
            return `${x},${y}`;
        });

        return `M ${points.join(' L ')}`;
    };

    const getBpPath = (isSystolic: boolean) => {
        const values = bloodPressureData.map(d => isSystolic ? d.systolic : d.diastolic);
        return createPath(values, 60, 140, 200);
    };

    const getHrPath = () => {
        const values = heartRateData.map(d => d.bpm);
        return createPath(values, 50, 100, 200);
    };

    return (
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-dark mb-6">Vital Trends</h3>

            {/* Blood Pressure Trend */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h4 className="font-medium text-dark">Blood Pressure</h4>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-2xl font-bold text-dark">120/80</span>
                            <span className="text-sm text-gray-500">mmHg</span>
                            <span className="flex items-center gap-1 text-sm text-green-600">
                                <TrendingDown size={16} />
                                2%
                            </span>
                        </div>
                    </div>
                    <div className="flex gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 bg-teal-500 rounded-full"></span>
                            <span className="text-gray-600">Systolic</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
                            <span className="text-gray-600">Diastolic</span>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <svg width="100%" height="200" viewBox="0 0 600 200" className="overflow-visible">
                        {/* Grid lines */}
                        <line x1="40" y1="40" x2="560" y2="40" stroke="#f0f0f0" strokeWidth="1" />
                        <line x1="40" y1="80" x2="560" y2="80" stroke="#f0f0f0" strokeWidth="1" />
                        <line x1="40" y1="120" x2="560" y2="120" stroke="#f0f0f0" strokeWidth="1" />
                        <line x1="40" y1="160" x2="560" y2="160" stroke="#f0f0f0" strokeWidth="1" />

                        {/* Axes */}
                        <line x1="40" y1="160" x2="560" y2="160" stroke="#e5e7eb" strokeWidth="2" />
                        <line x1="40" y1="40" x2="40" y2="160" stroke="#e5e7eb" strokeWidth="2" />

                        {/* X-axis labels */}
                        {bloodPressureData.map((d, i) => (
                            <text
                                key={i}
                                x={40 + (i * 520) / 6}
                                y="180"
                                fontSize="12"
                                fill="#666"
                                textAnchor="middle"
                            >
                                {d.day}
                            </text>
                        ))}

                        {/* Systolic line */}
                        <path
                            d={getBpPath(true)}
                            fill="none"
                            stroke="#17a286"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />

                        {/* Diastolic line */}
                        <path
                            d={getBpPath(false)}
                            fill="none"
                            stroke="#3b82f6"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />

                        {/* Interactive dots */}
                        {bloodPressureData.map((d, i) => {
                            const x = 40 + (i * 520) / 6;
                            const ySys = 160 - ((d.systolic - 60) / 80) * 120;
                            const yDia = 160 - ((d.diastolic - 60) / 80) * 120;

                            return (
                                <g key={i}>
                                    <circle
                                        cx={x}
                                        cy={ySys}
                                        r="4"
                                        fill="#17a286"
                                        className="cursor-pointer hover:r-6 transition-all"
                                        onMouseEnter={(e) => setBpTooltip({ x: e.clientX, y: e.clientY, day: d.day, value: `${d.systolic} mmHg` })}
                                        onMouseLeave={() => setBpTooltip(null)}
                                    />
                                    <circle
                                        cx={x}
                                        cy={yDia}
                                        r="4"
                                        fill="#3b82f6"
                                        className="cursor-pointer hover:r-6 transition-all"
                                        onMouseEnter={(e) => setBpTooltip({ x: e.clientX, y: e.clientY, day: d.day, value: `${d.diastolic} mmHg` })}
                                        onMouseLeave={() => setBpTooltip(null)}
                                    />
                                </g>
                            );
                        })}
                    </svg>

                    {bpTooltip && (
                        <div
                            className="fixed z-50 bg-white px-3 py-2 rounded-lg shadow-lg border border-gray-200 text-sm pointer-events-none"
                            style={{ left: bpTooltip.x + 10, top: bpTooltip.y - 10 }}
                        >
                            <div className="font-medium">{bpTooltip.day}</div>
                            <div className="text-gray-600">{bpTooltip.value}</div>
                        </div>
                    )}
                </div>
            </div>

            {/* Heart Rate Trend */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h4 className="font-medium text-dark">Heart Rate</h4>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-2xl font-bold text-dark">73</span>
                            <span className="text-sm text-gray-500">bpm</span>
                            <span className="flex items-center gap-1 text-sm text-green-600">
                                <TrendingUp size={16} />
                                Normal
                            </span>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <svg width="100%" height="200" viewBox="0 0 600 200" className="overflow-visible">
                        {/* Grid lines */}
                        <line x1="40" y1="40" x2="560" y2="40" stroke="#f0f0f0" strokeWidth="1" />
                        <line x1="40" y1="80" x2="560" y2="80" stroke="#f0f0f0" strokeWidth="1" />
                        <line x1="40" y1="120" x2="560" y2="120" stroke="#f0f0f0" strokeWidth="1" />
                        <line x1="40" y1="160" x2="560" y2="160" stroke="#f0f0f0" strokeWidth="1" />

                        {/* Axes */}
                        <line x1="40" y1="160" x2="560" y2="160" stroke="#e5e7eb" strokeWidth="2" />
                        <line x1="40" y1="40" x2="40" y2="160" stroke="#e5e7eb" strokeWidth="2" />

                        {/* X-axis labels */}
                        {heartRateData.map((d, i) => (
                            <text
                                key={i}
                                x={40 + (i * 520) / 6}
                                y="180"
                                fontSize="12"
                                fill="#666"
                                textAnchor="middle"
                            >
                                {d.day}
                            </text>
                        ))}

                        {/* Gradient fill */}
                        <defs>
                            <linearGradient id="hrGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#f97316" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                            </linearGradient>
                        </defs>

                        {/* Area under curve */}
                        <path
                            d={`${getHrPath()} L 560,160 L 40,160 Z`}
                            fill="url(#hrGradient)"
                        />

                        {/* Heart rate line */}
                        <path
                            d={getHrPath()}
                            fill="none"
                            stroke="#f97316"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />

                        {/* Interactive dots */}
                        {heartRateData.map((d, i) => {
                            const x = 40 + (i * 520) / 6;
                            const y = 160 - ((d.bpm - 50) / 50) * 120;

                            return (
                                <circle
                                    key={i}
                                    cx={x}
                                    cy={y}
                                    r="4"
                                    fill="#f97316"
                                    className="cursor-pointer hover:r-6 transition-all"
                                    onMouseEnter={(e) => setHrTooltip({ x: e.clientX, y: e.clientY, day: d.day, value: `${d.bpm} bpm` })}
                                    onMouseLeave={() => setHrTooltip(null)}
                                />
                            );
                        })}
                    </svg>

                    {hrTooltip && (
                        <div
                            className="fixed z-50 bg-white px-3 py-2 rounded-lg shadow-lg border border-gray-200 text-sm pointer-events-none"
                            style={{ left: hrTooltip.x + 10, top: hrTooltip.y - 10 }}
                        >
                            <div className="font-medium">{hrTooltip.day}</div>
                            <div className="text-gray-600">{hrTooltip.value}</div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
