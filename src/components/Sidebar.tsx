import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Bot,
    FolderLock,
    History,
    Activity,
    Lightbulb,
    Stethoscope,
    Bell,
    Pill,
    ScanLine,
    Settings,
    LogOut
} from 'lucide-react';
import clsx from 'clsx';
import logoSvg from '../assets/logo.svg';

const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Bot, label: 'AI Assistant', path: '/ai-assistant' },
    { icon: FolderLock, label: 'Health Locker', path: '/locker' },
    { icon: History, label: 'Health Timeline', path: '/timeline' },
    { icon: Activity, label: 'Vitals', path: '/vitals' },
    { icon: Lightbulb, label: 'Health Insights', path: '/insights' },
    { icon: Stethoscope, label: 'Find a Doctor', path: '/find-doctor' },
    { icon: Bell, label: 'Reminders', path: '/reminders', badge: 0 },
    { icon: Pill, label: 'Pill Identifier', path: '/pill-identifier' },
    { icon: ScanLine, label: 'Prescription Scanner', path: '/scanner' },
];

export const Sidebar: React.FC = () => {
    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-100 flex flex-col z-20 hidden md:flex">
            <div className="p-6">
                <div className="flex items-center gap-3 mb-1">
                    <img src={logoSvg} alt="ArogyaLocker" className="w-8 h-8" />
                    <span className="text-xl font-bold text-dark">ArogyaLocker</span>
                </div>
                <p className="text-xs text-primary ml-11">Care Powered by Intelligence</p>
            </div>

            <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                <div className="px-3 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Tools
                </div>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            clsx(
                                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium',
                                isActive
                                    ? 'bg-primary/10 text-primary'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-dark'
                            )
                        }
                    >
                        <item.icon size={20} />
                        <span className="flex-1">{item.label}</span>
                        {item.badge !== undefined && item.badge > 0 && (
                            <span className="bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                                {item.badge}
                            </span>
                        )}
                    </NavLink>
                ))}

                <div className="mt-8 px-3 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Settings
                </div>
                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        clsx(
                            'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium',
                            isActive
                                ? 'bg-primary/10 text-primary'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-dark'
                        )
                    }
                >
                    <Settings size={20} />
                    <span>Profile & Settings</span>
                </NavLink>
            </div>

            <div className="p-4 border-t border-gray-100">
                <button className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors text-sm font-medium">
                    <LogOut size={20} />
                    <span>Sign Out</span>
                </button>
            </div>
        </aside>
    );
};
