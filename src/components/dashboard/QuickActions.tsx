import React from 'react';
import { ScanLine, Upload, Bell, Pill } from 'lucide-react';

interface QuickActionsProps {
    onAction: (action: string) => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ onAction }) => {
    const actions = [
        { id: 'scan', icon: ScanLine, label: 'Scan Prescription', color: 'text-teal-500', bg: 'bg-teal-50' },
        { id: 'upload', icon: Upload, label: 'Upload Document', color: 'text-blue-500', bg: 'bg-blue-50' },
        { id: 'reminder', icon: Bell, label: 'Set Reminder', color: 'text-orange-500', bg: 'bg-orange-50' },
        { id: 'drug-info', icon: Pill, label: 'Drug Info', color: 'text-purple-500', bg: 'bg-purple-50' },
    ];

    return (
        <div className="mb-6">
            <h3 className="text-lg font-bold text-dark mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {actions.map((action) => (
                    <button
                        key={action.id}
                        onClick={() => onAction(action.id)}
                        className="bg-white rounded-xl p-6 border border-gray-100 hover:border-primary hover:shadow-md transition-all group text-center"
                    >
                        <div className={`w-12 h-12 ${action.bg} rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                            <action.icon size={24} className={action.color} />
                        </div>
                        <p className="text-sm font-medium text-dark">{action.label}</p>
                    </button>
                ))}
            </div>
        </div>
    );
};
