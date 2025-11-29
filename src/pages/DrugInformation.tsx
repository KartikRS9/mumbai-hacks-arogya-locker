import React, { useState } from 'react';
import { Search, Plus, AlertCircle } from 'lucide-react';

export const DrugInformation: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [medicationName, setMedicationName] = useState('');
    const [medications, setMedications] = useState<string[]>([]);

    const handleAddMedication = () => {
        if (medicationName.trim()) {
            setMedications([...medications, medicationName.trim()]);
            setMedicationName('');
        }
    };

    return (
        <div className="max-w-4xl">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-dark mb-2">Drug Information</h1>
                <p className="text-gray-500">Search for medication information, side effects, and interactions</p>
            </div>

            {/* Search Section */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
                <div className="flex gap-3">
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search for a medication (e.g., Aspirin, Ibuprofen)..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                    </div>
                    <button className="px-6 py-3 bg-primary text-white font-medium rounded-xl hover:bg-teal-600 transition-colors flex items-center gap-2">
                        <Search size={20} />
                        Search
                    </button>
                </div>
            </div>

            {/* Drug Interaction Checker */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-dark mb-2">Drug Interaction Checker</h2>
                <p className="text-gray-500 text-sm mb-6">Add medications to check for potential interactions</p>

                {/* Add Medication Input */}
                <div className="flex gap-3 mb-6">
                    <input
                        type="text"
                        placeholder="Enter medication name..."
                        value={medicationName}
                        onChange={(e) => setMedicationName(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAddMedication()}
                        className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                    <button
                        onClick={handleAddMedication}
                        className="px-6 py-3 bg-gray-100 text-dark font-medium rounded-xl hover:bg-gray-200 transition-colors"
                    >
                        Add
                    </button>
                </div>

                {/* Medications List */}
                {medications.length > 0 && (
                    <div className="mb-6 space-y-2">
                        {medications.map((med, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-teal-50 rounded-lg">
                                <span className="text-dark font-medium">{med}</span>
                                <button
                                    onClick={() => setMedications(medications.filter((_, i) => i !== index))}
                                    className="text-gray-400 hover:text-red-500 transition-colors"
                                >
                                    ×
                                </button>
                            </div>
                        ))}
                        {medications.length >= 2 && (
                            <button className="w-full mt-4 py-3 bg-primary text-white font-medium rounded-xl hover:bg-teal-600 transition-colors">
                                Check Interactions
                            </button>
                        )}
                    </div>
                )}

                {/* Disclaimer */}
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                    <AlertCircle size={20} className="text-gray-400 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-600">
                        This information is for educational purposes only. Always consult your healthcare provider or pharmacist for medical advice.
                    </p>
                </div>
            </div>
        </div>
    );
};
