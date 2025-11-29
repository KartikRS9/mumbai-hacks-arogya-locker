import React, { useState } from 'react';
import { Activity, Heart, Droplet, Thermometer, Weight, TrendingUp, TrendingDown, Plus, Calendar } from 'lucide-react';
import clsx from 'clsx';

interface VitalReading {
    id: string;
    date: string;
    bloodPressure: { systolic: number; diastolic: number };
    heartRate: number;
    temperature: number;
    oxygenLevel: number;
    weight: number;
    glucose?: number;
}

// Dummy vital readings data
const dummyVitals: VitalReading[] = [
    {
        id: 'V-001',
        date: '2024-01-28',
        bloodPressure: { systolic: 120, diastolic: 80 },
        heartRate: 72,
        temperature: 98.6,
        oxygenLevel: 98,
        weight: 75.5,
        glucose: 95
    },
    {
        id: 'V-002',
        date: '2024-01-27',
        bloodPressure: { systolic: 122, diastolic: 82 },
        heartRate: 75,
        temperature: 98.4,
        oxygenLevel: 97,
        weight: 75.8,
        glucose: 102
    },
    {
        id: 'V-003',
        date: '2024-01-26',
        bloodPressure: { systolic: 118, diastolic: 78 },
        heartRate: 70,
        temperature: 98.5,
        oxygenLevel: 98,
        weight: 75.3,
        glucose: 88
    }
];

export const Vitals: React.FC = () => {
    const [activeTab, setActiveTab] = useState('You');
    const [vitals] = useState<VitalReading[]>(dummyVitals);
    const [showAddModal, setShowAddModal] = useState(false);

    const latestVital = vitals[0];

    const getStatus = (type: string, value: number) => {
        switch (type) {
            case 'bp-sys':
                return value < 120 ? 'normal' : value < 140 ? 'elevated' : 'high';
            case 'bp-dia':
                return value < 80 ? 'normal' : value < 90 ? 'elevated' : 'high';
            case 'hr':
                return value >= 60 && value <= 100 ? 'normal' : 'abnormal';
            case 'temp':
                return value >= 97 && value <= 99 ? 'normal' : 'abnormal';
            case 'o2':
                return value >= 95 ? 'normal' : 'low';
            case 'glucose':
                return value < 100 ? 'normal' : value < 126 ? 'prediabetic' : 'high';
            default:
                return 'normal';
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'normal':
                return 'text-green-600 bg-green-50';
            case 'elevated':
            case 'prediabetic':
                return 'text-orange-600 bg-orange-50';
            case 'high':
            case 'abnormal':
            case 'low':
                return 'text-red-600 bg-red-50';
            default:
                return 'text-gray-600 bg-gray-50';
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-dark mb-2">Vitals Tracking</h1>
                    <p className="text-gray-500">Monitor your health metrics and track trends over time</p>
                </div>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-teal-600 transition-colors font-medium"
                >
                    <Plus size={18} />
                    Add Reading
                </button>
            </div>

            {/* Profile Tabs */}
            <div className="flex gap-2 mb-6 bg-gray-50 p-1 rounded-xl w-fit">
                {['You', 'Mom', 'Dad'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={clsx(
                            "px-6 py-2 rounded-lg text-sm font-medium transition-all",
                            activeTab === tab
                                ? "bg-primary text-white shadow-sm"
                                : "text-gray-600 hover:bg-gray-200"
                        )}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Latest Vitals Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {/* Blood Pressure */}
                <div className="bg-white rounded-xl border border-gray-100 p-6">
                    <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                            <Activity size={24} className="text-red-600" />
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(getStatus('bp-sys', latestVital.bloodPressure.systolic))}`}>
                            {getStatus('bp-sys', latestVital.bloodPressure.systolic).toUpperCase()}
                        </span>
                    </div>
                    <h3 className="text-sm text-gray-500 mb-1">Blood Pressure</h3>
                    <div className="text-3xl font-bold text-dark mb-1">
                        {latestVital.bloodPressure.systolic}/{latestVital.bloodPressure.diastolic}
                    </div>
                    <p className="text-sm text-gray-500">mmHg</p>
                </div>

                {/* Heart Rate */}
                <div className="bg-white rounded-xl border border-gray-100 p-6">
                    <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                            <Heart size={24} className="text-pink-600" />
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(getStatus('hr', latestVital.heartRate))}`}>
                            {getStatus('hr', latestVital.heartRate).toUpperCase()}
                        </span>
                    </div>
                    <h3 className="text-sm text-gray-500 mb-1">Heart Rate</h3>
                    <div className="text-3xl font-bold text-dark mb-1">{latestVital.heartRate}</div>
                    <p className="text-sm text-gray-500">bpm</p>
                </div>

                {/* Temperature */}
                <div className="bg-white rounded-xl border border-gray-100 p-6">
                    <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                            <Thermometer size={24} className="text-orange-600" />
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(getStatus('temp', latestVital.temperature))}`}>
                            {getStatus('temp', latestVital.temperature).toUpperCase()}
                        </span>
                    </div>
                    <h3 className="text-sm text-gray-500 mb-1">Temperature</h3>
                    <div className="text-3xl font-bold text-dark mb-1">{latestVital.temperature}</div>
                    <p className="text-sm text-gray-500">°F</p>
                </div>

                {/* Oxygen Level */}
                <div className="bg-white rounded-xl border border-gray-100 p-6">
                    <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Droplet size={24} className="text-blue-600" />
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(getStatus('o2', latestVital.oxygenLevel))}`}>
                            {getStatus('o2', latestVital.oxygenLevel).toUpperCase()}
                        </span>
                    </div>
                    <h3 className="text-sm text-gray-500 mb-1">Blood Oxygen</h3>
                    <div className="text-3xl font-bold text-dark mb-1">{latestVital.oxygenLevel}</div>
                    <p className="text-sm text-gray-500">%</p>
                </div>

                {/* Weight */}
                <div className="bg-white rounded-xl border border-gray-100 p-6">
                    <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                            <Weight size={24} className="text-purple-600" />
                        </div>
                        <TrendingDown size={20} className="text-green-600" />
                    </div>
                    <h3 className="text-sm text-gray-500 mb-1">Weight</h3>
                    <div className="text-3xl font-bold text-dark mb-1">{latestVital.weight}</div>
                    <p className="text-sm text-gray-500">kg</p>
                </div>

                {/* Glucose */}
                {latestVital.glucose && (
                    <div className="bg-white rounded-xl border border-gray-100 p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                                <Activity size={24} className="text-teal-600" />
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(getStatus('glucose', latestVital.glucose))}`}>
                                {getStatus('glucose', latestVital.glucose).toUpperCase()}
                            </span>
                        </div>
                        <h3 className="text-sm text-gray-500 mb-1">Blood Glucose</h3>
                        <div className="text-3xl font-bold text-dark mb-1">{latestVital.glucose}</div>
                        <p className="text-sm text-gray-500">mg/dL</p>
                    </div>
                )}
            </div>

            {/* History */}
            <div className="bg-white rounded-xl border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-dark mb-4">Recent Readings</h2>
                <div className="space-y-3">
                    {vitals.map((vital) => (
                        <div key={vital.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                            <div className="flex items-center gap-4">
                                <Calendar size={18} className="text-gray-400" />
                                <div>
                                    <div className="font-medium text-dark">{formatDate(vital.date)}</div>
                                    <div className="text-sm text-gray-500">
                                        BP: {vital.bloodPressure.systolic}/{vital.bloodPressure.diastolic} •
                                        HR: {vital.heartRate} •
                                        O2: {vital.oxygenLevel}%
                                    </div>
                                </div>
                            </div>
                            <button className="text-primary hover:underline text-sm font-medium">
                                View Details
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
