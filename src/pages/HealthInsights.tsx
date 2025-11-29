import React, { useState, useEffect } from 'react';
import { AlertCircle, TrendingUp, Heart, Activity, Calendar, Pill, AlertTriangle, Info } from 'lucide-react';
import { MedicalHistoryService } from '../services/medicalHistory.service';

interface Insight {
    type: 'warning' | 'alert' | 'info' | 'reminder';
    category: string;
    title: string;
    message: string;
    priority: 'high' | 'medium' | 'low';
}

export const HealthInsights: React.FC = () => {
    const [insights, setInsights] = useState<Insight[]>([]);
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            // Load seed data first time
            await MedicalHistoryService.loadSeedData();

            // Get insights and profile
            const insightsData = await MedicalHistoryService.getHealthInsights();
            const profileData = MedicalHistoryService.getPatientProfile();

            setInsights(insightsData);
            setProfile(profileData);
        } catch (error) {
            console.error('Error loading health insights:', error);
        } finally {
            setLoading(false);
        }
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'warning':
                return <AlertTriangle className="text-orange-500" size={24} />;
            case 'alert':
                return <AlertCircle className="text-red-500" size={24} />;
            case 'reminder':
                return <Calendar className="text-blue-500" size={24} />;
            default:
                return <Info className="text-gray-500" size={24} />;
        }
    };

    const getColorClass = (type: string) => {
        switch (type) {
            case 'warning':
                return 'bg-orange-50 border-orange-200';
            case 'alert':
                return 'bg-red-50 border-red-200';
            case 'reminder':
                return 'bg-blue-50 border-blue-200';
            default:
                return 'bg-gray-50 border-gray-200';
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-gray-500">Loading health insights...</div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-dark mb-2">Health Insights</h1>
                <p className="text-gray-500">AI-powered analysis of your health data and personalized recommendations</p>
            </div>

            {/* Patient Summary Card */}
            {profile && (
                <div className="bg-gradient-to-r from-teal-500 to-blue-500 rounded-2xl p-6 text-white mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold mb-2">
                                {profile.first_name} {profile.last_name}
                            </h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                                <div>
                                    <div className="text-sm opacity-80">Age</div>
                                    <div className="text-lg font-semibold">{profile.current_age} years</div>
                                </div>
                                <div>
                                    <div className="text-sm opacity-80">BMI</div>
                                    <div className="text-lg font-semibold">{profile.metrics.bmi}</div>
                                </div>
                                <div>
                                    <div className="text-sm opacity-80">Blood Type</div>
                                    <div className="text-lg font-semibold">{profile.blood_type}</div>
                                </div>
                                <div>
                                    <div className="text-sm opacity-80">Weight</div>
                                    <div className="text-lg font-semibold">{profile.metrics.weight_kg} kg</div>
                                </div>
                            </div>
                        </div>
                        <div className="hidden md:block">
                            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
                                <Heart size={48} />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Insights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {insights.map((insight, index) => (
                    <div
                        key={index}
                        className={`${getColorClass(insight.type)} border-2 rounded-2xl p-6 transition-all hover:shadow-lg`}
                    >
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 mt-1">
                                {getIcon(insight.type)}
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                                        {insight.category}
                                    </span>
                                    <span className={`text-xs px-2 py-1 rounded-full ${insight.priority === 'high'
                                            ? 'bg-red-100 text-red-700'
                                            : insight.priority === 'medium'
                                                ? 'bg-yellow-100 text-yellow-700'
                                                : 'bg-gray-100 text-gray-700'
                                        }`}>
                                        {insight.priority.toUpperCase()}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold text-dark mb-2">{insight.title}</h3>
                                <p className="text-gray-700 text-sm leading-relaxed">{insight.message}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                            <Activity size={24} className="text-purple-600" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-dark">{insights.filter(i => i.type === 'alert').length}</div>
                            <div className="text-sm text-gray-500">Critical Alerts</div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                            <TrendingUp size={24} className="text-orange-600" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-dark">{insights.filter(i => i.type === 'warning').length}</div>
                            <div className="text-sm text-gray-500">Warnings</div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <Pill size={24} className="text-blue-600" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-dark">{insights.filter(i => i.category === 'Medication').length}</div>
                            <div className="text-sm text-gray-500">Med Reminders</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
