import React from 'react';

interface HeroProps {
    userName: string;
}

export const Hero: React.FC<HeroProps> = ({ userName }) => {
    return (
        <div className="bg-gradient-to-r from-primary to-teal-500 rounded-2xl p-8 text-white">
            <h1 className="text-3xl font-bold mb-2">
                Hello, {userName} 👋
            </h1>
            <p className="text-white/90">Here's your health overview for today</p>
        </div>
    );
};
