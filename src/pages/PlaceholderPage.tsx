import React from 'react';
import { Construction } from 'lucide-react';

interface PlaceholderPageProps {
    title: string;
}

export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6 text-gray-400">
                <Construction size={40} />
            </div>
            <h1 className="text-2xl font-bold text-dark mb-2">{title}</h1>
            <p className="text-gray-500 max-w-md">
                This feature is currently under development. Check back soon for updates!
            </p>
        </div>
    );
};
