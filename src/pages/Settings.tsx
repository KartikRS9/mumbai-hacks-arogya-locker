import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';

export const Settings: React.FC = () => {
    const [familyProfiles, setFamilyProfiles] = useState([
        { id: 1, name: 'You', relation: 'Self', canDelete: false },
        { id: 2, name: 'Mom', relation: 'Mother', canDelete: true },
        { id: 3, name: 'Dad', relation: 'Father', canDelete: true },
    ]);

    return (
        <div className="max-w-4xl">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-dark mb-2">Profile & Settings</h1>
                <p className="text-gray-500">Manage your profile, data, and application preferences.</p>
            </div>

            {/* Personal Information */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
                <h2 className="text-lg font-bold text-dark mb-6">Personal Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name
                        </label>
                        <input
                            type="text"
                            defaultValue="Kart"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Date of Birth
                        </label>
                        <input
                            type="date"
                            defaultValue="1985-05-20"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Mobile Number
                        </label>
                        <input
                            type="tel"
                            defaultValue="555-987-6543"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email (cannot be changed)
                        </label>
                        <input
                            type="email"
                            defaultValue="admin@arogyalocker.com"
                            disabled
                            className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-xl text-gray-500 cursor-not-allowed"
                        />
                    </div>
                </div>
            </div>

            {/* Manage Family Profiles */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-dark mb-4">Manage Family Profiles</h2>

                <div className="space-y-3">
                    {familyProfiles.map((profile) => (
                        <div
                            key={profile.id}
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                        >
                            <span className="font-medium text-dark">{profile.name}</span>
                            <div className="flex items-center gap-3">
                                <span className="text-sm text-gray-500">{profile.relation}</span>
                                {profile.canDelete && (
                                    <button
                                        onClick={() => setFamilyProfiles(familyProfiles.filter(p => p.id !== profile.id))}
                                        className="text-gray-400 hover:text-red-500 transition-colors"
                                    >
                                        <X size={18} />
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <p className="text-sm text-gray-500 mt-4">
                    The "Self" profile uses your account name and cannot be deleted.
                </p>

                <button className="mt-4 w-full py-3 bg-primary/10 text-primary font-medium rounded-xl hover:bg-primary/20 transition-colors flex items-center justify-center gap-2">
                    <Plus size={20} />
                    Add Family Member
                </button>
            </div>

            {/* FAB */}
            <button className="fixed bottom-6 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:bg-teal-600 transition-colors z-50">
                <Plus size={28} />
            </button>
        </div>
    );
};
