import React from 'react';
import { Clock, Pill, ChevronRight } from 'lucide-react';

const suggestions = [
    {
        icon: Clock,
        title: 'Plan your day',
        desc: 'Set a new reminder to stay on top of your health tasks.',
        color: 'text-teal-600',
        bg: 'bg-teal-50',
    },
    {
        icon: Pill,
        title: 'Check drug interactions',
        desc: 'Ensure your medications are safe to take together.',
        color: 'text-teal-600',
        bg: 'bg-teal-50',
    },
];

export const Suggestions: React.FC = () => {
    return (
        <div className="mb-8">
            <h2 className="text-lg font-bold text-dark mb-4">Smart Suggestions</h2>
            <div className="space-y-4">
                {suggestions.map((item, index) => (
                    <button
                        key={index}
                        className="w-full bg-white p-4 rounded-xl border border-teal-100 hover:border-teal-300 transition-colors flex items-center gap-4 text-left group"
                    >
                        <div className={`w-10 h-10 rounded-full ${item.bg} ${item.color} flex items-center justify-center`}>
                            <item.icon size={20} />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-semibold text-dark">{item.title}</h3>
                            <p className="text-sm text-gray-500">{item.desc}</p>
                        </div>
                        <ChevronRight size={20} className="text-gray-400 group-hover:text-teal-500 transition-colors" />
                    </button>
                ))}
            </div>
        </div>
    );
};
