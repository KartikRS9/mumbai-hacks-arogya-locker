import React, { useState } from 'react';
import { Upload as UploadIcon, X, FileText, Pill, Calendar, User, CheckCircle } from 'lucide-react';

interface ExtractedMedication {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
}

interface PrescriptionResult {
    patientName: string;
    doctorName: string;
    date: string;
    medications: ExtractedMedication[];
}

export const PrescriptionScanner: React.FC = () => {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [result, setResult] = useState<PrescriptionResult | null>(null);

    // Dummy prescription extraction result
    const dummyResult: PrescriptionResult = {
        patientName: 'John Doe',
        doctorName: 'Dr. Sarah Johnson',
        date: '2024-01-15',
        medications: [
            {
                name: 'Metformin',
                dosage: '500mg',
                frequency: 'Twice daily',
                duration: '30 days'
            },
            {
                name: 'Lisinopril',
                dosage: '10mg',
                frequency: 'Once daily',
                duration: '30 days'
            },
            {
                name: 'Atorvastatin',
                dosage: '20mg',
                frequency: 'Once daily at bedtime',
                duration: '30 days'
            }
        ]
    };

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setSelectedImage(reader.result as string);
                setResult(null);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleProcess = () => {
        setIsProcessing(true);
        // Simulate OCR processing
        setTimeout(() => {
            setResult(dummyResult);
            setIsProcessing(false);
        }, 3000);
    };

    const handleReset = () => {
        setSelectedImage(null);
        setResult(null);
        setIsProcessing(false);
    };

    const handleSaveToLocker = () => {
        alert('Prescription saved to Health Locker!');
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-dark mb-2">Prescription Scanner</h1>
                <p className="text-gray-500">
                    Upload a photo of your prescription to automatically extract medication details
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Upload Section */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <h2 className="font-bold text-dark mb-4">Upload Prescription</h2>

                    {!selectedImage ? (
                        <label className="block">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                            />
                            <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-primary hover:bg-teal-50/30 transition-all cursor-pointer">
                                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                                    <UploadIcon size={32} className="text-white" />
                                </div>
                                <h3 className="font-semibold text-dark mb-2">Upload Prescription Image</h3>
                                <p className="text-sm text-gray-500 mb-4">
                                    Click to upload or drag and drop
                                </p>
                                <p className="text-xs text-gray-400">PNG, JPG, JPEG, WEBP up to 10MB</p>
                            </div>
                        </label>
                    ) : (
                        <div className="space-y-4">
                            <div className="relative">
                                <img
                                    src={selectedImage}
                                    alt="Prescription"
                                    className="w-full h-80 object-cover rounded-xl"
                                />
                                <button
                                    onClick={handleReset}
                                    className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            {!result && (
                                <button
                                    onClick={handleProcess}
                                    disabled={isProcessing}
                                    className="w-full bg-primary text-white font-semibold py-3 rounded-xl hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isProcessing ? 'Processing...' : 'Extract Prescription Data'}
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* Results Section */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <h2 className="font-bold text-dark mb-4">Extracted Information</h2>

                    {!result && !isProcessing && (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <FileText size={32} className="text-gray-400" />
                            </div>
                            <p className="text-gray-500">Upload a prescription to extract data</p>
                        </div>
                    )}

                    {isProcessing && (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                            <p className="text-gray-600 font-medium">Processing prescription...</p>
                            <p className="text-sm text-gray-500 mt-2">Using OCR to extract text</p>
                        </div>
                    )}

                    {result && (
                        <div className="space-y-4">
                            {/* Success Message */}
                            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                                <div className="flex items-center gap-3">
                                    <CheckCircle size={24} className="text-green-600" />
                                    <div>
                                        <h3 className="font-bold text-dark">Extraction Successful!</h3>
                                        <p className="text-sm text-gray-600">Found {result.medications.length} medications</p>
                                    </div>
                                </div>
                            </div>

                            {/* Patient & Doctor Info */}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-gray-50 p-3 rounded-lg">
                                    <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                                        <User size={14} />
                                        Patient
                                    </div>
                                    <div className="font-semibold text-dark">{result.patientName}</div>
                                </div>
                                <div className="bg-gray-50 p-3 rounded-lg">
                                    <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                                        <Calendar size={14} />
                                        Date
                                    </div>
                                    <div className="font-semibold text-dark">
                                        {new Date(result.date).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-50 p-3 rounded-lg">
                                <div className="text-gray-500 text-xs mb-1">Doctor</div>
                                <div className="font-semibold text-dark">{result.doctorName}</div>
                            </div>

                            {/* Medications */}
                            <div>
                                <h4 className="font-semibold text-dark mb-3">Medications ({result.medications.length})</h4>
                                <div className="space-y-3">
                                    {result.medications.map((med, index) => (
                                        <div key={index} className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                                            <div className="flex items-start gap-3">
                                                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                    <Pill size={16} className="text-purple-600" />
                                                </div>
                                                <div className="flex-1">
                                                    <h5 className="font-bold text-dark mb-2">{med.name}</h5>
                                                    <div className="grid grid-cols-3 gap-2 text-sm">
                                                        <div>
                                                            <div className="text-xs text-gray-500">Dosage</div>
                                                            <div className="font-medium">{med.dosage}</div>
                                                        </div>
                                                        <div>
                                                            <div className="text-xs text-gray-500">Frequency</div>
                                                            <div className="font-medium">{med.frequency}</div>
                                                        </div>
                                                        <div>
                                                            <div className="text-xs text-gray-500">Duration</div>
                                                            <div className="font-medium">{med.duration}</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 pt-4">
                                <button
                                    onClick={handleSaveToLocker}
                                    className="flex-1 bg-primary text-white font-semibold py-3 rounded-xl hover:bg-teal-600 transition-colors"
                                >
                                    Save to Health Locker
                                </button>
                                <button
                                    onClick={handleReset}
                                    className="px-6 py-3 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                                >
                                    Scan Another
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Info Box */}
            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h3 className="font-bold text-dark mb-2">How it works</h3>
                <ul className="text-sm text-gray-700 space-y-2">
                    <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Upload a clear photo of your prescription</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Our AI extracts medication names, dosages, and frequencies</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Review and save to your Health Locker</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Set automatic reminders for each medication</span>
                    </li>
                </ul>
            </div>
        </div>
    );
};
