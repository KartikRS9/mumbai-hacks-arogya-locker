import React from 'react';
import { Plus, CheckCircle2 } from 'lucide-react';

export const RemindersCard: React.FC = () => {
    // Mock empty state for now
    const reminders: any[] = [];

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-dark">Today's Reminders</h2>
                <button className="text-sm text-primary font-medium hover:underline">View All</button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                {reminders.length === 0 ? (
                    <>
                        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-4 relative">
                            <div className="absolute inset-0 border-2 border-dashed border-gray-200 rounded-full animate-spin-slow"></div>
                            <CheckCircle2 size={32} className="text-teal-200" />
                        </div>
                        <h3 className="text-dark font-semibold mb-1">You're all caught up for today.</h3>
                        <p className="text-gray-500 text-sm mb-6">Looks like a peaceful day! Add a reminder if you need one.</p>

                        <button className="flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-2 rounded-lg font-medium hover:bg-teal-100 transition-colors">
                            <Plus size={18} />
                            Set Reminder
                        </button>
                    </>
                ) : (
                    <div>List of reminders...</div>
                )}
            </div>
        </div>
    );
};
