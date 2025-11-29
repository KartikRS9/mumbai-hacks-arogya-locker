import React, { useState } from 'react';
import { Pill, AlertTriangle, CheckCircle } from 'lucide-react';

export const Interactions: React.FC = () => {
    const [meds, setMeds] = useState<string>('');
    const [result, setResult] = useState<any>(null);

    const checkInteractions = () => {
        // Mock logic
        setResult({
            severity: 'moderate',
            message: 'Potential interaction between Metformin and Aspirin.'
        });
    };

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Check Interactions</h2>

            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Enter medications (comma separated)</label>
                <textarea
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    rows={3}
                    placeholder="e.g. Metformin, Aspirin, Lisinopril"
                    value={meds}
                    onChange={(e) => setMeds(e.target.value)}
                />
            </div>

            <button
                onClick={checkInteractions}
                className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-teal-600 transition-colors flex items-center justify-center gap-2 mb-6"
            >
                <Pill size={20} />
                Check Safety
            </button>

            {result && (
                <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 flex gap-3">
                    <AlertTriangle className="text-orange-500 shrink-0" size={24} />
                    <div>
                        <h3 className="font-bold text-orange-800 mb-1">Moderate Interaction Found</h3>
                        <p className="text-orange-700 text-sm">{result.message}</p>
                    </div>
                </div>
            )}
        </div>
    );
};
