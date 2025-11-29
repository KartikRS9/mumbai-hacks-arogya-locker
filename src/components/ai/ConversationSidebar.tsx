import React from 'react';
import { MessageSquarePlus, ExternalLink } from 'lucide-react';
import logoSvg from '../../assets/logo.svg';

export const ConversationSidebar: React.FC = () => {
    return (
        <div className="w-64 bg-white border-r border-gray-100 flex flex-col h-full">
            {/* Header */}
            <div className="p-6 border-b border-gray-100">
                <div className="flex items-center gap-3 mb-1">
                    <img src={logoSvg} alt="ArogyaLocker" className="w-8 h-8" />
                    <span className="text-lg font-bold text-dark">ArogyaLocker</span>
                </div>
                <p className="text-xs text-primary ml-11">Care Powered by Intelligence</p>
            </div>

            {/* New Chat Button */}
            <div className="p-4">
                <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-white rounded-xl font-medium hover:bg-teal-600 transition-colors">
                    <MessageSquarePlus size={20} />
                    <span>New Chat</span>
                </button>
            </div>

            {/* Conversations List */}
            <div className="flex-1 px-4 overflow-y-auto">
                <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                        <MessageSquarePlus size={24} className="text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-500">No conversations yet</p>
                </div>
            </div>

            {/* User Profile */}
            <div className="p-4 border-t border-gray-100">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold text-sm">
                        PD
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-dark truncate">Prathalmesh Daltat...</p>
                        <p className="text-xs text-gray-500 truncate">prathalmesh@...</p>
                    </div>
                    <button className="p-1 text-gray-400 hover:text-gray-600">
                        <ExternalLink size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};
