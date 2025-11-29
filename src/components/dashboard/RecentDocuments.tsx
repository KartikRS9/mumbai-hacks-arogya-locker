import React from 'react';

export const RecentDocuments: React.FC = () => {
    return (
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-dark">Recent Documents</h3>
                <button className="text-primary hover:text-teal-600 font-medium text-sm">
                    View All
                </button>
            </div>

            <div className="text-center py-8 text-gray-500">
                <p>No documents uploaded yet</p>
            </div>
        </div>
    );
};
