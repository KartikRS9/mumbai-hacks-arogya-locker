import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface QuickActionButtonProps {
    icon: LucideIcon;
    label: string;
    onClick?: () => void;
    color?: string;
}

export const QuickActionButton: React.FC<QuickActionButtonProps> = ({
    icon: Icon,
    label,
    onClick,
    color = 'text-primary'
}) => {
    return (
        <button
            onClick={onClick}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all"
        >
            <Icon size={16} className={color} />
            <span>{label}</span>
        </button>
    );
};
