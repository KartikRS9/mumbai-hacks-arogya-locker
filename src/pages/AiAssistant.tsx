import React, { useState } from 'react';
import { Send, Bot, Stethoscope, Pill, Zap, Heart, Plus, Droplet } from 'lucide-react';
import { ConversationSidebar } from '../components/ai/ConversationSidebar';
import { AiModeSelector } from '../components/ai/AiModeSelector';
import { QuickActionButton } from '../components/ai/QuickActionButton';

export const AiAssistant: React.FC = () => {
    const [query, setQuery] = useState('');

    return (
        <div className="fixed inset-0 flex bg-secondary">
            {/* Conversation Sidebar */}
            <ConversationSidebar />

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </button>
                        <h1 className="text-lg font-bold text-dark">AI Health Assistant</h1>
                    </div>
                    <AiModeSelector />
                </div>

                {/* Chat Content */}
                <div className="flex-1 flex flex-col items-center justify-center p-6 overflow-y-auto">
                    <div className="text-center max-w-2xl mx-auto">
                        {/* Robot Icon */}
                        <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <Bot size={40} className="text-primary" />
                        </div>

                        {/* Welcome Message */}
                        <h2 className="text-2xl font-bold text-dark mb-2">How can I help you today?</h2>
                        <p className="text-gray-500 mb-8">Ask me anything about your health!</p>

                        {/* Quick Action Buttons */}
                        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
                            <QuickActionButton
                                icon={Stethoscope}
                                label="Symptoms Checker"
                                color="text-primary"
                            />
                            <QuickActionButton
                                icon={Pill}
                                label="Medication Info"
                                color="text-blue-500"
                            />
                            <QuickActionButton
                                icon={Zap}
                                label="Fitness Tips"
                                color="text-orange-500"
                            />
                            <QuickActionButton
                                icon={Heart}
                                label="Heart Health"
                                color="text-red-500"
                            />
                            <QuickActionButton
                                icon={Plus}
                                label="First Aid"
                                color="text-red-600"
                            />
                            <QuickActionButton
                                icon={Droplet}
                                label="Nutrition"
                                color="text-primary"
                            />
                        </div>
                    </div>
                </div>

                {/* Input Area */}
                <div className="bg-white border-t border-gray-100 p-6">
                    <div className="max-w-3xl mx-auto">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Ask about health, symptoms, medications..."
                                className="w-full pl-4 pr-12 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white outline-none transition-all"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                            <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gray-200 text-gray-400 rounded-lg hover:bg-primary hover:text-white transition-colors">
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
