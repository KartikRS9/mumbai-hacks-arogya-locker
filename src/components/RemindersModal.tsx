import React, { useState } from 'react';
import { Bell, Calendar, Clock, X } from 'lucide-react';

export const RemindersModal: React.FC = () => {
    const [title, setTitle] = useState('');
    const [time, setTime] = useState('');

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Set Reminder</h2>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Reminder Title</label>
                    <input
                        type="text"
                        placeholder="e.g. Take Metformin"
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                        <div className="relative">
                            <input
                                type="time"
                                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                            />
                            <Clock className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Frequency</label>
                        <select className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none">
                            <option>Daily</option>
                            <option>Weekly</option>
                            <option>As Needed</option>
                        </select>
                    </div>
                </div>

                <button className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-teal-600 transition-colors flex items-center justify-center gap-2 mt-4">
                    <Bell size={20} />
                    Set Reminder
                </button>
            </div>
        </div>
    );
};
