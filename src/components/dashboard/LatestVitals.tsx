import React from 'react';

export const LatestVitals: React.FC = () => {
    return (
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <h3 className="text-lg font-bold text-dark mb-6">Latest Vitals</h3>

            <div className="text-center py-8">
                <p className="text-gray-500 mb-4">No vitals recorded</p>
                <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-teal-600 transition-colors font-medium text-sm">
                    Log Vitals
                </button>
            </div>
        </div>
    );
};
