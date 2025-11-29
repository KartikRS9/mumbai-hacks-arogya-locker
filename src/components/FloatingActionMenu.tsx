import React, { useState } from 'react';
import { Plus, Activity, Upload, Pill, Calendar, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface FloatingActionMenuProps {
    onAction: (action: string) => void;
}

export const FloatingActionMenu: React.FC<FloatingActionMenuProps> = ({ onAction }) => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const actions = [
        { id: 'add-vitals', label: 'Add Vitals', icon: Activity, color: 'bg-green-500 hover:bg-green-600' },
        { id: 'upload', label: 'Upload Document', icon: Upload, color: 'bg-blue-500 hover:bg-blue-600' },
        { id: 'add-medication', label: 'Add Medication', icon: Pill, color: 'bg-purple-500 hover:bg-purple-600' },
        { id: 'book-appointment', label: 'Book Appointment', icon: Calendar, color: 'bg-orange-500 hover:bg-orange-600' },
        { id: 'reminder', label: 'Add Reminder', icon: Bell, color: 'bg-primary hover:bg-teal-600' },
    ];

    const handleAction = (actionId: string) => {
        if (actionId === 'book-appointment') {
            navigate('/find-doctor');
        } else {
            onAction(actionId);
        }
        setIsOpen(false);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Action Buttons */}
            <div className={`flex flex-col gap-3 mb-3 transition-all duration-300 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                {actions.map((action, index) => {
                    const Icon = action.icon;
                    return (
                        <div
                            key={action.id}
                            className="flex items-center gap-3 animate-in slide-in-from-bottom"
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            <span className="bg-white px-3 py-2 rounded-lg shadow-lg text-sm font-medium text-dark whitespace-nowrap">
                                {action.label}
                            </span>
                            <button
                                onClick={() => handleAction(action.id)}
                                className={`w-12 h-12 ${action.color} text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110`}
                            >
                                <Icon size={20} />
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* Main FAB */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 ${isOpen ? 'rotate-45' : ''}`}
            >
                <Plus size={28} />
            </button>

            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/20 -z-10"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </div>
    );
};
