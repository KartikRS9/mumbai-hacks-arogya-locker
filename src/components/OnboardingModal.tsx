import React from 'react';
import { X } from 'lucide-react';

interface OnboardingModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden relative animate-in fade-in zoom-in duration-300">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
                >
                    <X size={24} />
                </button>

                <div className="p-8 text-center">
                    <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                        👋
                    </div>

                    <h2 className="text-2xl font-bold text-dark mb-2">Welcome to ArogyaLocker!</h2>
                    <p className="text-gray-600 mb-8">
                        Your personal health vault powered by intelligence. Securely store records, track vitals, and get AI-driven insights.
                    </p>

                    <div className="flex gap-4">
                        <button
                            onClick={onClose}
                            className="flex-1 py-3 text-gray-500 font-medium hover:bg-gray-50 rounded-xl transition-colors"
                        >
                            Skip
                        </button>
                        <button
                            onClick={onClose}
                            className="flex-1 py-3 bg-primary text-white font-bold rounded-xl hover:bg-teal-600 transition-colors shadow-lg shadow-teal-500/20"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
