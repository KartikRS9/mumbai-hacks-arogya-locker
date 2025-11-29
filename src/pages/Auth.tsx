import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import clsx from 'clsx';
import logoSvg from '../assets/logo.svg';

export const Auth: React.FC = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [rememberMe, setRememberMe] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock login
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-secondary via-white to-teal-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
                {/* Header */}
                <div className="p-8 text-center">
                    <img src={logoSvg} alt="ArogyaLocker" className="w-16 h-16 mx-auto mb-4" />
                    <h1 className="text-3xl font-bold text-dark mb-2">ArogyaLocker</h1>
                    <p className="text-primary text-sm font-medium">Care Powered by Intelligence</p>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-100 bg-gray-50/50">
                    <button
                        className={clsx(
                            "flex-1 py-4 text-sm font-semibold transition-all relative",
                            isLogin ? "text-primary bg-white" : "text-gray-400 hover:text-gray-600"
                        )}
                        onClick={() => setIsLogin(true)}
                    >
                        Sign In
                        {isLogin && <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full" />}
                    </button>
                    <button
                        className={clsx(
                            "flex-1 py-4 text-sm font-semibold transition-all relative",
                            !isLogin ? "text-primary bg-white" : "text-gray-400 hover:text-gray-600"
                        )}
                        onClick={() => setIsLogin(false)}
                    >
                        Sign Up
                        {!isLogin && <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full" />}
                    </button>
                </div>

                {/* Form */}
                <div className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Email Input */}
                        <div className="relative">
                            <Mail size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Email Address"
                                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-dark placeholder-gray-400"
                            />
                        </div>

                        {/* Password Input */}
                        <div className="relative">
                            <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="password"
                                placeholder="Password"
                                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-dark placeholder-gray-400"
                            />
                        </div>

                        {/* Remember Me & Forgot Password */}
                        {isLogin && (
                            <div className="flex items-center justify-between">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                        className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary/20"
                                    />
                                    <span className="text-sm text-gray-600">Remember me</span>
                                </label>
                                <button type="button" className="text-sm text-primary hover:text-teal-600 font-medium">
                                    Forgot Password?
                                </button>
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full bg-primary text-white font-semibold py-3.5 rounded-xl hover:bg-teal-600 transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2 group"
                        >
                            <span>{isLogin ? 'Sign In' : 'Sign Up'}</span>
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    {/* Terms Footer */}
                    <p className="text-xs text-gray-500 text-center mt-6">
                        By continuing, you agree to our{' '}
                        <a href="#" className="text-primary hover:underline">Terms</a>
                        {' '}and{' '}
                        <a href="#" className="text-primary hover:underline">Privacy Policy</a>
                    </p>
                </div>
            </div>
        </div>
    );
};
