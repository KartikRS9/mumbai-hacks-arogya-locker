import React, { useState } from 'react';
import { X, Activity, Droplet, Heart, Thermometer } from 'lucide-react';

interface AddVitalsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const AddVitalsModal: React.FC<AddVitalsModalProps> = ({ isOpen, onClose }) => {
    const [vitals, setVitals] = useState({
        bloodPressureSys: '',
        bloodPressureDia: '',
        heartRate: '',
        temperature: '',
        oxygenLevel: '',
        weight: '',
        glucose: '',
    });

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <Activity size={20} className="text-green-600" />
                        </div>
                        <h2 className="text-xl font-bold text-dark">Add Vitals</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Blood Pressure */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Blood Pressure (mmHg)
                        </label>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <input
                                    type="number"
                                    placeholder="Systolic (120)"
                                    value={vitals.bloodPressureSys}
                                    onChange={(e) => setVitals({ ...vitals, bloodPressureSys: e.target.value })}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                />
                                <span className="text-xs text-gray-500 mt-1">Systolic</span>
                            </div>
                            <div>
                                <input
                                    type="number"
                                    placeholder="Diastolic (80)"
                                    value={vitals.bloodPressureDia}
                                    onChange={(e) => setVitals({ ...vitals, bloodPressureDia: e.target.value })}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                />
                                <span className="text-xs text-gray-500 mt-1">Diastolic</span>
                            </div>
                        </div>
                    </div>

                    {/* Heart Rate */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                            <Heart size={16} className="text-red-500" />
                            Heart Rate (bpm)
                        </label>
                        <input
                            type="number"
                            placeholder="72"
                            value={vitals.heartRate}
                            onChange={(e) => setVitals({ ...vitals, heartRate: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                    </div>

                    {/* Temperature */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                            <Thermometer size={16} className="text-orange-500" />
                            Temperature (°F)
                        </label>
                        <input
                            type="number"
                            step="0.1"
                            placeholder="98.6"
                            value={vitals.temperature}
                            onChange={(e) => setVitals({ ...vitals, temperature: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                    </div>

                    {/* Oxygen Level */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                            <Droplet size={16} className="text-blue-500" />
                            Blood Oxygen (%)
                        </label>
                        <input
                            type="number"
                            placeholder="98"
                            value={vitals.oxygenLevel}
                            onChange={(e) => setVitals({ ...vitals, oxygenLevel: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Weight */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Weight (kg)
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                placeholder="70"
                                value={vitals.weight}
                                onChange={(e) => setVitals({ ...vitals, weight: e.target.value })}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            />
                        </div>

                        {/* Glucose */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Blood Glucose (mg/dL)
                            </label>
                            <input
                                type="number"
                                placeholder="100"
                                value={vitals.glucose}
                                onChange={(e) => setVitals({ ...vitals, glucose: e.target.value })}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            />
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100">
                    <button
                        onClick={onClose}
                        className="px-6 py-3 text-gray-700 font-medium rounded-xl hover:bg-gray-100 transition-colors"
                    >
                        Cancel
                    </button>
                    <button className="px-6 py-3 bg-green-500 text-white font-medium rounded-xl hover:bg-green-600 transition-colors">
                        Save Vitals
                    </button>
                </div>
            </div>
        </div>
    );
};
