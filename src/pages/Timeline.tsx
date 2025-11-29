import React, { useState, useEffect } from 'react';
import { Calendar, Activity, Pill, FileText, Syringe, Stethoscope, AlertCircle, CheckCircle } from 'lucide-react';
import clsx from 'clsx';
import { MedicalHistoryService } from '../services/medicalHistory.service';

type EventType = 'all' | 'condition' | 'medication' | 'doctor-visit' | 'lab-test' | 'surgery' | 'vaccination' | 'symptom' | 'other';

interface TimelineEvent {
    type: 'condition' | 'medication';
    date: string;
    title: string;
    description: string;
    status: string;
    severity?: string;
    icd_code?: string;
    endDate?: string | null;
    reason?: string;
}

export const Timeline: React.FC = () => {
    const [activeTab, setActiveTab] = useState('You');
    const [selectedFilter, setSelectedFilter] = useState<EventType>('all');
    const [events, setEvents] = useState<TimelineEvent[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTimeline();
    }, []);

    const loadTimeline = async () => {
        try {
            await MedicalHistoryService.loadSeedData();
            const timelineEvents = await MedicalHistoryService.getTimelineEvents();
            setEvents(timelineEvents);
        } catch (error) {
            console.error('Error loading timeline:', error);
        } finally {
            setLoading(false);
        }
    };

    const filters: { type: EventType; label: string; color: string }[] = [
        { type: 'all', label: 'All Events', color: 'bg-gray-100 text-gray-700 hover:bg-gray-200' },
        { type: 'condition', label: 'Conditions', color: 'bg-red-100 text-red-700 hover:bg-red-200' },
        { type: 'medication', label: 'Medication', color: 'bg-purple-100 text-purple-700 hover:bg-purple-200' },
        { type: 'doctor-visit', label: 'Doctor Visit', color: 'bg-blue-100 text-blue-700 hover:bg-blue-200' },
        { type: 'lab-test', label: 'Lab Test', color: 'bg-teal-100 text-teal-700 hover:bg-teal-200' },
        { type: 'surgery', label: 'Surgery', color: 'bg-red-100 text-red-700 hover:bg-red-200' },
        { type: 'vaccination', label: 'Vaccination', color: 'bg-green-100 text-green-700 hover:bg-green-200' },
        { type: 'symptom', label: 'Symptom', color: 'bg-orange-100 text-orange-700 hover:bg-orange-200' },
        { type: 'other', label: 'Other', color: 'bg-gray-100 text-gray-700 hover:bg-gray-200' },
    ];

    const filteredEvents = selectedFilter === 'all'
        ? events
        : events.filter(e => e.type === selectedFilter);

    const getEventIcon = (type: string) => {
        switch (type) {
            case 'condition':
                return <Stethoscope size={20} />;
            case 'medication':
                return <Pill size={20} />;
            case 'doctor-visit':
                return <Activity size={20} />;
            case 'lab-test':
                return <FileText size={20} />;
            case 'surgery':
                return <AlertCircle size={20} />;
            case 'vaccination':
                return <Syringe size={20} />;
            default:
                return <Calendar size={20} />;
        }
    };

    const getEventColor = (type: string, status: string) => {
        if (status === 'Active') {
            return 'border-l-red-500 bg-red-50';
        } else if (status === 'Resolved' || status === 'Completed') {
            return 'border-l-green-500 bg-green-50';
        } else if (status === 'Discontinued') {
            return 'border-l-gray-500 bg-gray-50';
        }
        return 'border-l-blue-500 bg-blue-50';
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-gray-500">Loading timeline...</div>
            </div>
        );
    }

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-dark mb-2">Health Timeline</h1>
                <p className="text-gray-500">Complete medical history and health events</p>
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

            {/* Event Type Filters */}
            <div className="flex flex-wrap gap-2 mb-8">
                {filters.map((filter) => (
                    <button
                        key={filter.type}
                        onClick={() => setSelectedFilter(filter.type)}
                        className={clsx(
                            "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                            selectedFilter === filter.type
                                ? filter.color + " shadow-sm"
                                : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                        )}
                    >
                        {filter.label}
                    </button>
                ))}
            </div>

            {/* Timeline */}
            {filteredEvents.length === 0 ? (
                <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Calendar size={40} className="text-gray-400" />
                    </div>
                    <h3 className="text-lg font-bold text-dark mb-2">No events found</h3>
                    <p className="text-gray-500 text-sm max-w-md mx-auto">
                        No medical events match the selected filter. Try selecting a different filter or profile.
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredEvents.map((event, index) => (
                        <div
                            key={index}
                            className={`${getEventColor(event.type, event.status)} border-l-4 rounded-r-xl p-6 transition-all hover:shadow-md`}
                        >
                            <div className="flex items-start gap-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${event.status === 'Active' ? 'bg-red-100 text-red-600' :
                                        event.status === 'Resolved' || event.status === 'Completed' ? 'bg-green-100 text-green-600' :
                                            'bg-gray-100 text-gray-600'
                                    }`}>
                                    {getEventIcon(event.type)}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <h3 className="text-lg font-bold text-dark">{event.title}</h3>
                                            <p className="text-sm text-gray-500">{formatDate(event.date)}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${event.status === 'Active' ? 'bg-red-100 text-red-700' :
                                                    event.status === 'Resolved' || event.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                                        'bg-gray-100 text-gray-700'
                                                }`}>
                                                {event.status}
                                            </span>
                                            {event.status === 'Active' && (
                                                <CheckCircle size={20} className="text-red-500" />
                                            )}
                                        </div>
                                    </div>
                                    <p className="text-gray-700 mb-2">{event.description}</p>
                                    {event.icd_code && (
                                        <div className="text-xs text-gray-500">
                                            ICD-10: {event.icd_code}
                                        </div>
                                    )}
                                    {event.severity && (
                                        <div className="text-xs text-gray-500">
                                            Severity: {event.severity}
                                        </div>
                                    )}
                                    {event.endDate && (
                                        <div className="text-xs text-gray-500 mt-2">
                                            Ended: {formatDate(event.endDate)} {event.reason && `(${event.reason})`}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                <div className="bg-white rounded-xl border border-gray-100 p-4">
                    <div className="text-2xl font-bold text-dark">{events.filter(e => e.type === 'condition').length}</div>
                    <div className="text-sm text-gray-500">Total Conditions</div>
                </div>
                <div className="bg-white rounded-xl border border-gray-100 p-4">
                    <div className="text-2xl font-bold text-dark">{events.filter(e => e.type === 'medication').length}</div>
                    <div className="text-sm text-gray-500">Medications Prescribed</div>
                </div>
                <div className="bg-white rounded-xl border border-gray-100 p-4">
                    <div className="text-2xl font-bold text-dark">{events.filter(e => e.status === 'Active').length}</div>
                    <div className="text-sm text-gray-500">Currently Active</div>
                </div>
            </div>
        </div>
    );
};
