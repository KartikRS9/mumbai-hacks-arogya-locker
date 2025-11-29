import React from 'react';

export const DailyTip: React.FC = () => {
    return (
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
            <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">😴</span>
                </div>
                <div>
                    <h4 className="font-bold mb-2">SLEEP</h4>
                    <p className="text-sm text-white/90">
                        Prioritize 7-9 hours of quality sleep per night for optimal health.
                    </p>
                </div>
            </div>
        </div>
    );
};
