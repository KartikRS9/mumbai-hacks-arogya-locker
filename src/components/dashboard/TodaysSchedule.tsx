import React from 'react';
import { Plus } from 'lucide-react';

export const TodaysSchedule: React.FC = () => {
    return (
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-dark">Today's Schedule</h3>
                <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                    <Plus size={20} className="text-gray-600" />
                </button>
            </div>

            <div className="text-center py-8">
                <p className="text-gray-500 mb-2">No reminders for today</p>
                <button className="text-primary hover:text-teal-600 font-medium text-sm">
                    Add Reminder
                </button>
            </div>

            {/* Adherence Section */}
            <div className="mt-6 pt-6 border-t border-gray-100">
                <h4 className="font-semibold text-dark mb-4">Adherence</h4>

                <div className="space-y-4">
                    <div>
                        <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-gray-600">Today's Progress</span>
                            <span className="font-semibold text-primary">0%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full" style={{ width: '0%' }}></div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-gray-600 text-sm">Current Streak</span>
                        <span className="font-semibold text-dark">~5 days</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
