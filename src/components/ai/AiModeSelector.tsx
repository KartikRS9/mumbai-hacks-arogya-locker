import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

interface AiMode {
    id: string;
    name: string;
    description: string;
    color: string;
}

const AI_MODES: AiMode[] = [
    { id: 'standard', name: 'Standard', description: 'Balanced and helpful assistant', color: 'bg-blue-500' },
    { id: 'doctor', name: 'Doctor', description: 'Professional medical terminology', color: 'bg-green-500' },
    { id: 'simple', name: 'Simple', description: 'Plain language explanations', color: 'bg-orange-500' },
    { id: 'wellness', name: 'Wellness Coach', description: 'Motivational and lifestyle focused', color: 'bg-pink-500' },
    { id: 'emergency', name: 'Emergency', description: 'Crisis intervention and advice', color: 'bg-red-500' },
];

export const AiModeSelector: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedMode, setSelectedMode] = useState<AiMode>(AI_MODES[0]);

    const handleSelectMode = (mode: AiMode) => {
        setSelectedMode(mode);
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
            >
                <div className={clsx('w-2 h-2 rounded-full', selectedMode.color)}></div>
                <span>{selectedMode.name}</span>
                <ChevronDown size={16} className={clsx('transition-transform', isOpen && 'rotate-180')} />
            </button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute top-full right-0 mt-2 w-72 bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden">
                        {AI_MODES.map((mode) => (
                            <button
                                key={mode.id}
                                onClick={() => handleSelectMode(mode)}
                                className={clsx(
                                    'w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0',
                                    selectedMode.id === mode.id && 'bg-blue-50'
                                )}
                            >
                                <div className="flex items-start gap-3">
                                    <div className={clsx('w-2 h-2 rounded-full mt-1.5', mode.color)}></div>
                                    <div className="flex-1">
                                        <div className="font-medium text-sm text-gray-900">{mode.name}</div>
                                        <div className="text-xs text-gray-500 mt-0.5">{mode.description}</div>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};
