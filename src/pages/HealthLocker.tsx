import React, { useState } from 'react';
import { FolderLock, Search, Filter, Image as ImageIcon, FileText, Download, Calendar, User, Pill, Stethoscope, Eye, X } from 'lucide-react';
import clsx from 'clsx';

interface PrescriptionFile {
    id: string;
    type: 'Prescription' | 'Lab Report' | 'Medical Certificate';
    patientName: string;
    date: string;
    doctorName: string;
    medications: {
        drug: string;
        dose: string;
        frequency: string;
        condition: string;
    }[];
}

// Dummy prescription data
const dummyDocuments: PrescriptionFile[] = [
    {
        id: 'RX-2024-001',
        type: 'Prescription',
        patientName: 'John Doe',
        date: '2024-01-15',
        doctorName: 'Dr. Sarah Johnson',
        medications: [
            {
                drug: 'Metformin',
                dose: '500mg',
                frequency: 'Twice daily (Morning & Evening)',
                condition: 'Type 2 Diabetes'
            },
            {
                drug: 'Lisinopril',
                dose: '10mg',
                frequency: 'Once daily (Morning)',
                condition: 'Hypertension'
            }
        ]
    },
    {
        id: 'RX-2024-002',
        type: 'Prescription',
        patientName: 'John Doe',
        date: '2024-02-20',
        doctorName: 'Dr. Michael Chen',
        medications: [
            {
                drug: 'Atorvastatin',
                dose: '20mg',
                frequency: 'Once daily (Night)',
                condition: 'High Cholesterol'
            },
            {
                drug: 'Aspirin',
                dose: '75mg',
                frequency: 'Once daily (Morning)',
                condition: 'Cardiovascular Protection'
            }
        ]
    },
    {
        id: 'RX-2024-003',
        type: 'Prescription',
        patientName: 'John Doe',
        date: '2024-03-10',
        doctorName: 'Dr. Emily Rodriguez',
        medications: [
            {
                drug: 'Omeprazole',
                dose: '20mg',
                frequency: 'Once daily (Before breakfast)',
                condition: 'Acid Reflux'
            }
        ]
    },
    {
        id: 'LAB-2024-001',
        type: 'Lab Report',
        patientName: 'John Doe',
        date: '2024-01-20',
        doctorName: 'Dr. Sarah Johnson',
        medications: []
    }
];

export const HealthLocker: React.FC = () => {
    const [activeTab, setActiveTab] = useState('You');
    const [documents, setDocuments] = useState<PrescriptionFile[]>(dummyDocuments);
    const [selectedType, setSelectedType] = useState('All Types');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDoc, setSelectedDoc] = useState<PrescriptionFile | null>(null);

    const filteredDocs = documents.filter(doc => {
        const matchesType = selectedType === 'All Types' || doc.type === selectedType;
        const matchesSearch = searchQuery === '' ||
            doc.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            doc.medications.some(m =>
                m.drug.toLowerCase().includes(searchQuery.toLowerCase()) ||
                m.condition.toLowerCase().includes(searchQuery.toLowerCase())
            );
        return matchesType && matchesSearch;
    });

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-dark">Digital Health Locker</h1>
                <p className="text-gray-500">Store and manage your medical records for yourself and your family.</p>
            </div>

            {/* Family Tabs */}
            <div className="flex gap-2 mb-6 bg-gray-50 p-1 rounded-xl w-fit">
                {['You', 'Mom', 'Dad'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={clsx(
                            "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                            activeTab === tab
                                ? "bg-primary text-white shadow-sm"
                                : "text-gray-600 hover:bg-gray-200"
                        )}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Documents List */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-bold text-dark">Documents for {activeTab} ({filteredDocs.length})</h2>
                    <div className="flex gap-2">
                        <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
                            <FileText size={16} />
                            Export CSV
                        </button>
                        <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
                            <Download size={16} />
                            Export PDF
                        </button>
                    </div>
                </div>

                <div className="flex gap-4 mb-6">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search by patient, drug, or condition..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        />
                    </div>
                    <select
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="px-4 py-2 bg-white border border-gray-200 rounded-lg outline-none text-gray-600"
                    >
                        <option>All Types</option>
                        <option>Prescription</option>
                        <option>Lab Report</option>
                        <option>Medical Certificate</option>
                    </select>
                </div>

                {/* Documents Grid */}
                {filteredDocs.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                            <FolderLock size={32} />
                        </div>
                        <h3 className="text-lg font-semibold text-dark mb-1">No documents found</h3>
                        <p className="text-gray-500 text-sm">Try adjusting your search or filters.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredDocs.map((doc) => (
                            <div
                                key={doc.id}
                                className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg transition-all cursor-pointer"
                                onClick={() => setSelectedDoc(doc)}
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                                        <FileText size={24} className="text-primary" />
                                    </div>
                                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded">
                                        {doc.type}
                                    </span>
                                </div>

                                <h3 className="font-bold text-dark mb-3">{doc.id}</h3>

                                <div className="space-y-2 text-sm mb-4">
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <User size={14} />
                                        <span>{doc.patientName}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <Calendar size={14} />
                                        <span>{formatDate(doc.date)}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <Stethoscope size={14} />
                                        <span>{doc.doctorName}</span>
                                    </div>
                                    {doc.medications.length > 0 && (
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <Pill size={14} />
                                            <span>{doc.medications.length} medication{doc.medications.length > 1 ? 's' : ''}</span>
                                        </div>
                                    )}
                                </div>

                                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors">
                                    <Eye size={16} />
                                    View Details
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Document Detail Modal */}
            {selectedDoc && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedDoc(null)}>
                    <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        {/* Header */}
                        <div className="bg-gradient-to-r from-teal-500 to-blue-500 text-white p-6 rounded-t-2xl">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold mb-2">{selectedDoc.type}</h2>
                                    <p className="text-sm opacity-90">{selectedDoc.id}</p>
                                </div>
                                <button
                                    onClick={() => setSelectedDoc(null)}
                                    className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6 space-y-6">
                            {/* Patient Info */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-sm text-gray-500 mb-1">Patient Name</div>
                                    <div className="font-semibold text-dark">{selectedDoc.patientName}</div>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-500 mb-1">Date</div>
                                    <div className="font-semibold text-dark">{formatDate(selectedDoc.date)}</div>
                                </div>
                                <div className="col-span-2">
                                    <div className="text-sm text-gray-500 mb-1">Doctor</div>
                                    <div className="font-semibold text-dark">{selectedDoc.doctorName}</div>
                                </div>
                            </div>

                            {/* Medications */}
                            {selectedDoc.medications.length > 0 && (
                                <div>
                                    <h3 className="font-bold text-dark mb-3">Prescribed Medications</h3>
                                    <div className="space-y-3">
                                        {selectedDoc.medications.map((med, i) => (
                                            <div key={i} className="bg-gray-50 rounded-lg p-4 border-l-4 border-primary">
                                                <div className="flex items-start justify-between mb-3">
                                                    <div className="font-bold text-dark text-lg">{med.drug}</div>
                                                    <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">
                                                        {med.condition}
                                                    </span>
                                                </div>
                                                <div className="grid grid-cols-2 gap-4 text-sm">
                                                    <div>
                                                        <div className="text-gray-500 mb-1">Dosage</div>
                                                        <div className="font-semibold text-dark">{med.dose}</div>
                                                    </div>
                                                    <div>
                                                        <div className="text-gray-500 mb-1">Frequency</div>
                                                        <div className="font-semibold text-dark">{med.frequency}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {selectedDoc.type === 'Lab Report' && (
                                <div className="bg-blue-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-600">Lab report details would be displayed here.</p>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="border-t border-gray-100 p-6 flex gap-3">
                            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-primary text-white rounded-lg hover:bg-teal-600 transition-colors">
                                <Download size={18} />
                                Download PDF
                            </button>
                            <button
                                onClick={() => setSelectedDoc(null)}
                                className="px-6 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
