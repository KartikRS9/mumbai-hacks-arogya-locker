import React, { useState } from 'react';
import { Search, Star, MapPin, Phone, Mail, Calendar } from 'lucide-react';

interface Doctor {
    id: number;
    name: string;
    specialty: string;
    credentials: string;
    rating: number;
    experience: string;
    location: string;
    phone: string;
    email: string;
    availableDays: string[];
    avatar: string;
    color: string;
}

const mockDoctors: Doctor[] = [
    {
        id: 1,
        name: 'Dr. Rajesh Kumar',
        specialty: 'General Physician',
        credentials: 'MBBS, MD',
        rating: 4.8,
        experience: '15 years exp.',
        location: 'Mumbai, Maharashtra',
        phone: '+91 98765 43210',
        email: 'dr.rajesh@hospital.com',
        availableDays: ['Monday', 'Wednesday', 'Friday'],
        avatar: 'DRK',
        color: 'bg-teal-500'
    },
    {
        id: 2,
        name: 'Dr. Priya Sharma',
        specialty: 'Cardiologist',
        credentials: 'MBBS, MD, DM (Cardiology)',
        rating: 4.9,
        experience: '12 years exp.',
        location: 'Delhi, NCR',
        phone: '+91 98765 43211',
        email: 'dr.priya@hospital.com',
        availableDays: ['Tuesday', 'Thursday', 'Saturday'],
        avatar: 'DPS',
        color: 'bg-blue-500'
    },
    {
        id: 3,
        name: 'Dr. Amit Patel',
        specialty: 'Orthopedic',
        credentials: 'MBBS, MS (Ortho)',
        rating: 4.7,
        experience: '10 years exp.',
        location: 'Bangalore, Karnataka',
        phone: '+91 98765 43212',
        email: 'dr.amit@hospital.com',
        availableDays: ['Monday', 'Tuesday', 'Thursday'],
        avatar: 'DAP',
        color: 'bg-purple-500'
    },
];

export const FindDoctor: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSpecialty, setSelectedSpecialty] = useState('All Specialties');

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-dark mb-2">Find a Doctor</h1>
                <p className="text-gray-500">Search and connect with healthcare professionals near you.</p>
            </div>

            {/* Search and Filter */}
            <div className="flex gap-4 mb-8">
                <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search by name or specialty..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                </div>
                <select
                    value={selectedSpecialty}
                    onChange={(e) => setSelectedSpecialty(e.target.value)}
                    className="px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                    <option>All Specialties</option>
                    <option>General Physician</option>
                    <option>Cardiologist</option>
                    <option>Orthopedic</option>
                    <option>Pediatrician</option>
                    <option>Dermatologist</option>
                </select>
            </div>

            {/* Doctor Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockDoctors.map((doctor) => (
                    <div key={doctor.id} className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-shadow">
                        {/* Avatar and Basic Info */}
                        <div className="flex items-start gap-4 mb-4">
                            <div className={`w-16 h-16 ${doctor.color} rounded-2xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}>
                                {doctor.avatar}
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-dark text-lg mb-1">{doctor.name}</h3>
                                <p className="text-primary text-sm font-medium mb-1">{doctor.specialty}</p>
                                <p className="text-gray-500 text-xs">{doctor.credentials}</p>
                            </div>
                        </div>

                        {/* Rating and Experience */}
                        <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-100">
                            <div className="flex items-center gap-1">
                                <Star size={16} className="fill-orange-400 text-orange-400" />
                                <span className="font-bold text-dark">{doctor.rating}</span>
                            </div>
                            <span className="text-gray-500 text-sm">{doctor.experience}</span>
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-2 mb-4">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <MapPin size={16} className="text-gray-400 flex-shrink-0" />
                                <span className="truncate">{doctor.location}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Phone size={16} className="text-gray-400 flex-shrink-0" />
                                <span>{doctor.phone}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Mail size={16} className="text-gray-400 flex-shrink-0" />
                                <span className="truncate">{doctor.email}</span>
                            </div>
                        </div>

                        {/* Available Days */}
                        <div className="mb-4">
                            <p className="text-xs font-medium text-gray-500 mb-2">Available Days:</p>
                            <div className="flex flex-wrap gap-2">
                                {doctor.availableDays.map((day) => (
                                    <span key={day} className="px-3 py-1 bg-blue-50 text-blue-600 text-xs rounded-full">
                                        {day}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Book Appointment Button */}
                        <button className="w-full py-3 bg-dark text-white font-medium rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
                            <Calendar size={18} />
                            Book Appointment
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};
