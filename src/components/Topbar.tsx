import React, { useState, useRef, useEffect } from 'react';
import { Menu, Bell, Moon, Sun, Globe, User, ChevronDown, LogOut, Settings as SettingsIcon, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import logoSvg from '../assets/logo.svg';

interface TopbarProps {
    onMenuClick: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ onMenuClick }) => {
    const navigate = useNavigate();
    const { isDark, toggle } = useTheme();
    const [showLanguageMenu, setShowLanguageMenu] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [showAccountMenu, setShowAccountMenu] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState('EN');

    const notifRef = useRef<HTMLDivElement>(null);
    const accountRef = useRef<HTMLDivElement>(null);
    const langRef = useRef<HTMLDivElement>(null);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
                setShowNotifications(false);
            }
            if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
                setShowAccountMenu(false);
            }
            if (langRef.current && !langRef.current.contains(event.target as Node)) {
                setShowLanguageMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const languages = [
        { code: 'EN', name: 'English' },
        { code: 'HI', name: 'हिंदी' },
        { code: 'MR', name: 'मराठी' },
        { code: 'TA', name: 'தமிழ்' },
        { code: 'TE', name: 'తెలుగు' },
    ];

    const notifications = [
        { id: 1, title: 'Medication Reminder', message: 'Time to take your morning medication', time: '5 min ago', unread: true },
        { id: 2, title: 'Appointment Tomorrow', message: 'Dr. Sharma appointment at 10:00 AM', time: '2 hours ago', unread: true },
        { id: 3, title: 'Lab Results Ready', message: 'Your blood test results are available', time: '1 day ago', unread: false },
    ];

    return (
        <header className="sticky top-0 z-10 bg-white border-b border-gray-100 h-16 px-4 md:px-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                    <Menu size={24} />
                </button>

                {/* Mobile Logo */}
                <div className="md:hidden flex items-center gap-2">
                    <img src={logoSvg} alt="ArogyaLocker" className="w-8 h-8" />
                    <span className="text-lg font-bold text-dark">ArogyaLocker</span>
                </div>

                {/* Breadcrumbs placeholder */}
                <div className="hidden md:block text-sm text-gray-500">
                    <span className="text-gray-900 font-medium">Dashboard</span>
                </div>
            </div>

            <div className="flex items-center gap-2 md:gap-4">
                {/* Language Selector */}
                <div className="relative" ref={langRef}>
                    <button
                        onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                        className="p-2 text-gray-500 hover:bg-gray-100 rounded-full hidden sm:flex items-center gap-2 text-sm font-medium"
                    >
                        <Globe size={18} />
                        <span>{selectedLanguage}</span>
                        <ChevronDown size={14} />
                    </button>

                    {showLanguageMenu && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                            {languages.map((lang) => (
                                <button
                                    key={lang.code}
                                    onClick={() => {
                                        setSelectedLanguage(lang.code);
                                        setShowLanguageMenu(false);
                                    }}
                                    className={`w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center justify-between ${selectedLanguage === lang.code ? 'text-primary bg-primary/5' : 'text-gray-700'
                                        }`}
                                >
                                    <span>{lang.name}</span>
                                    {selectedLanguage === lang.code && <span className="text-primary">✓</span>}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Theme Toggle */}
                <button
                    onClick={toggle}
                    className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
                >
                    {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                {/* Notifications */}
                <div className="relative" ref={notifRef}>
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative"
                    >
                        <Bell size={20} />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                    </button>

                    {showNotifications && (
                        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 z-50">
                            <div className="flex items-center justify-between p-4 border-b border-gray-100">
                                <h3 className="font-bold text-dark">Notifications</h3>
                                <button onClick={() => setShowNotifications(false)} className="text-gray-400 hover:text-gray-600">
                                    <X size={18} />
                                </button>
                            </div>
                            <div className="max-h-96 overflow-y-auto">
                                {notifications.map((notif) => (
                                    <div key={notif.id} className={`p-4 border-b border-gray-50 hover:bg-gray-50 cursor-pointer ${notif.unread ? 'bg-blue-50/50' : ''}`}>
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h4 className="text-sm font-medium text-dark mb-1">{notif.title}</h4>
                                                <p className="text-sm text-gray-600 mb-1">{notif.message}</p>
                                                <span className="text-xs text-gray-400">{notif.time}</span>
                                            </div>
                                            {notif.unread && <span className="w-2 h-2 bg-primary rounded-full mt-1"></span>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="p-3 text-center border-t border-gray-100">
                                <button className="text-sm text-primary font-medium hover:underline">
                                    View All Notifications
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <div className="h-8 w-px bg-gray-200 mx-1 hidden sm:block"></div>

                {/* Account Menu */}
                <div className="relative" ref={accountRef}>
                    <button
                        onClick={() => setShowAccountMenu(!showAccountMenu)}
                        className="flex items-center gap-2 p-1 hover:bg-gray-50 rounded-full pr-3 transition-colors"
                    >
                        <div className="w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                            <User size={18} />
                        </div>
                        <span className="text-sm font-medium text-dark hidden sm:block">Kart</span>
                        <ChevronDown size={16} className="text-gray-400 hidden sm:block" />
                    </button>

                    {showAccountMenu && (
                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                            <div className="px-4 py-3 border-b border-gray-100">
                                <p className="text-sm font-medium text-dark">Kart</p>
                                <p className="text-xs text-gray-500">admin@arogyalocker.com</p>
                            </div>
                            <button
                                onClick={() => {
                                    navigate('/settings');
                                    setShowAccountMenu(false);
                                }}
                                className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3 text-sm text-gray-700"
                            >
                                <SettingsIcon size={16} />
                                Settings
                            </button>
                            <button
                                onClick={() => {
                                    navigate('/auth');
                                    setShowAccountMenu(false);
                                }}
                                className="w-full px-4 py-2 text-left hover:bg-red-50 flex items-center gap-3 text-sm text-red-600 border-t border-gray-100 mt-2"
                            >
                                <LogOut size={16} />
                                Sign Out
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};
