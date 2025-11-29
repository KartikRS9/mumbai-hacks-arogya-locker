import React, { useState } from 'react';
import { Bell, Plus, Clock, Pill, Calendar, Activity, Trash2, Edit } from 'lucide-react';
import clsx from 'clsx';
import { DraggableAddButton } from '../components/DraggableAddButton';

interface Reminder {
    id: string;
    title: string;
    type: 'Medication' | 'Appointment' | 'Exercise' | 'Checkup';
    time: string;
    frequency: string;
    notes?: string;
}

// Dummy reminder data
const dummyReminders: { [key: string]: Reminder[] } = {
    'You': [
        {
            id: 'R-001',
            title: 'Take Metformin',
            type: 'Medication',
            time: '08:00 AM',
            frequency: 'Daily',
            notes: '500mg with breakfast'
        },
        {
            id: 'R-002',
            title: 'Take Lisinopril',
            type: 'Medication',
            time: '08:00 AM',
            frequency: 'Daily',
            notes: '10mg for blood pressure'
        },
        {
            id: 'R-003',
            title: 'Evening Walk',
            type: 'Exercise',
            time: '06:00 PM',
            frequency: 'Daily',
            notes: '30 minutes moderate exercise'
        },
        {
            id: 'R-004',
            title: 'Dr. Williams Checkup',
            type: 'Appointment',
            time: '10:00 AM',
            frequency: 'March 15, 2024',
            notes: 'Quarterly diabetes checkup'
        }
    ],
    'Mom': [
        {
            id: 'R-M-001',
            title: 'Take Calcium Supplement',
            type: 'Medication',
            time: '09:00 AM',
            frequency: 'Daily',
            notes: '500mg with food'
        },
        {
            id: 'R-M-002',
            title: 'Blood Pressure Check',
            type: 'Checkup',
            time: '07:00 PM',
            frequency: 'Weekly',
            notes: 'Monitor and record'
        }
    ],
    'Dad': [
        {
            id: 'R-D-001',
            title: 'Take Aspirin',
            type: 'Medication',
            time: '08:30 AM',
            frequency: 'Daily',
            notes: '75mg after breakfast'
        }
    ]
};

export const Reminders: React.FC = () => {
    const [activeTab, setActiveTab] = useState('You');
    const [reminders, setReminders] = useState(dummyReminders);
    const [showAddModal, setShowAddModal] = useState(false);

    const handleAddReminder = () => {
        setShowAddModal(true);
        console.log('Add reminder clicked');
    };

    const handleDeleteReminder = (id: string) => {
        setReminders(prev => ({
            ...prev,
            [activeTab]: prev[activeTab].filter(r => r.id !== id)
        }));
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'Medication':
                return <Pill size={18} className="text-purple-500" />;
            case 'Appointment':
                return <Calendar size={18} className="text-blue-500" />;
            case 'Exercise':
                return <Activity size={18} className="text-green-500" />;
            case 'Checkup':
                return <Bell size={18} className="text-orange-500" />;
            default:
                return <Bell size={18} className="text-gray-500" />;
        }
    };

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'Medication':
                return 'bg-purple-100 text-purple-700';
            case 'Appointment':
                return 'bg-blue-100 text-blue-700';
            case 'Exercise':
                return 'bg-green-100 text-green-700';
            case 'Checkup':
                return 'bg-orange-100 text-orange-700';
            default:
                return 'bg-gray-100 text-gray-700';
        }
    };

    const currentReminders = reminders[activeTab] || [];

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-dark mb-2">Reminders</h1>
                    <p className="text-gray-500">Never miss your medications, appointments, or health activities.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 text-primary hover:bg-primary/5 rounded-lg transition-colors font-medium">
                    <Bell size={18} />
                    Enable Notifications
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

            {/* Reminders List */}
            {currentReminders.length === 0 ? (
                <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Bell size={40} className="text-gray-400" />
                    </div>
                    <h3 className="text-lg font-bold text-dark mb-2">No reminders set</h3>
                    <p className="text-gray-500 text-sm max-w-md mx-auto">
                        Create your first reminder to stay on top of your health
                    </p>
                </div>
            ) : (
                <div className="space-y-3">
                    {currentReminders.map((reminder) => (
                        <div
                            key={reminder.id}
                            className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md transition-all"
                        >
                            <div className="flex items-start gap-4">
                                {/* Icon */}
                                <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0">
                                    {getTypeIcon(reminder.type)}
                                </div>

                                {/* Content */}
                                <div className="flex-1">
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <h3 className="font-bold text-dark mb-1">{reminder.title}</h3>
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <Clock size={14} />
                                                <span>{reminder.time}</span>
                                                <span className="text-gray-400">•</span>
                                                <span>{reminder.frequency}</span>
                                            </div>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(reminder.type)}`}>
                                            {reminder.type}
                                        </span>
                                    </div>

                                    {reminder.notes && (
                                        <p className="text-sm text-gray-600 mb-3">{reminder.notes}</p>
                                    )}

                                    {/* Actions */}
                                    <div className="flex items-center gap-2">
                                        <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-gray-600 transition-colors">
                                            <Edit size={14} />
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDeleteReminder(reminder.id)}
                                            className="flex items-center gap-1 px-3 py-1.5 bg-red-50 hover:bg-red-100 rounded-lg text-sm text-red-600 transition-colors"
                                        >
                                            <Trash2 size={14} />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
                <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
                    <div className="flex items-center gap-3">
                        <Pill size={24} className="text-purple-600" />
                        <div>
                            <div className="text-2xl font-bold text-dark">
                                {currentReminders.filter(r => r.type === 'Medication').length}
                            </div>
                            <div className="text-sm text-gray-600">Medications</div>
                        </div>
                    </div>
                </div>

                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                    <div className="flex items-center gap-3">
                        <Calendar size={24} className="text-blue-600" />
                        <div>
                            <div className="text-2xl font-bold text-dark">
                                {currentReminders.filter(r => r.type === 'Appointment').length}
                            </div>
                            <div className="text-sm text-gray-600">Appointments</div>
                        </div>
                    </div>
                </div>

                <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                    <div className="flex items-center gap-3">
                        <Activity size={24} className="text-green-600" />
                        <div>
                            <div className="text-2xl font-bold text-dark">
                                {currentReminders.filter(r => r.type === 'Exercise').length}
                            </div>
                            <div className="text-sm text-gray-600">Exercise</div>
                        </div>
                    </div>
                </div>

                <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
                    <div className="flex items-center gap-3">
                        <Bell size={24} className="text-orange-600" />
                        <div>
                            <div className="text-2xl font-bold text-dark">
                                {currentReminders.filter(r => r.type === 'Checkup').length}
                            </div>
                            <div className="text-sm text-gray-600">Checkups</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Draggable Add Reminder Button */}
            <DraggableAddButton onClick={handleAddReminder} label="Add Reminder" />
        </div>
    );
};
