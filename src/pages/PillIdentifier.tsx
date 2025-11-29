import React, { useState } from 'react';
import { Camera, Upload as UploadIcon, X, CheckCircle, AlertCircle } from 'lucide-react';

interface PillResult {
    name: string;
    shape: string;
    color: string;
    imprint: string;
    uses: string;
    dosage: string;
    warnings: string[];
}

export const PillIdentifier: React.FC = () => {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<PillResult | null>(null);

    // Dummy pill identification result
    const dummyResult: PillResult = {
        name: 'Metformin Hydrochloride 500mg',
        shape: 'Oval',
        color: 'White',
        imprint: 'M 500',
        uses: 'Used to treat type 2 diabetes. Helps control blood sugar levels.',
        dosage: 'Typical dose: 500mg twice daily with meals. May be increased to 2000mg per day.',
        warnings: [
            'Take with food to reduce stomach upset',
            'May cause lactic acidosis in rare cases',
            'Inform doctor if you have kidney problems',
            'Avoid excessive alcohol consumption'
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

    const handleIdentify = () => {
        setIsAnalyzing(true);
        // Simulate API call
        setTimeout(() => {
            setResult(dummyResult);
            setIsAnalyzing(false);
        }, 2000);
    };

    const handleReset = () => {
        setSelectedImage(null);
        setResult(null);
        setIsAnalyzing(false);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-dark mb-2">Pill Identifier</h1>
                <p className="text-gray-500">Upload a photo of your pill to identify it and get detailed information</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Upload Section */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <h2 className="font-bold text-dark mb-4">Upload Pill Photo</h2>

                    {!selectedImage ? (
                        <label className="block">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                            />
                            <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-primary hover:bg-teal-50/30 transition-all cursor-pointer">
                                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Camera size={32} className="text-primary" />
                                </div>
                                <h3 className="font-semibold text-dark mb-2">Take or Upload Photo</h3>
                                <p className="text-sm text-gray-500 mb-4">
                                    Click to upload or drag and drop
                                </p>
                                <p className="text-xs text-gray-400">PNG, JPG, JPEG up to 10MB</p>
                            </div>
                        </label>
                    ) : (
                        <div className="space-y-4">
                            <div className="relative">
                                <img
                                    src={selectedImage}
                                    alt="Pill"
                                    className="w-full h-64 object-cover rounded-xl"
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
                                    onClick={handleIdentify}
                                    disabled={isAnalyzing}
                                    className="w-full bg-primary text-white font-semibold py-3 rounded-xl hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isAnalyzing ? 'Analyzing...' : 'Identify Pill'}
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* Results Section */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <h2 className="font-bold text-dark mb-4">Identification Results</h2>

                    {!result && !isAnalyzing && (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Camera size={32} className="text-gray-400" />
                            </div>
                            <p className="text-gray-500">Upload a pill photo to see results</p>
                        </div>
                    )}

                    {isAnalyzing && (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                            <p className="text-gray-600 font-medium">Analyzing pill...</p>
                        </div>
                    )}

                    {result && (
                        <div className="space-y-4">
                            {/* Pill Name */}
                            <div className="bg-teal-50 border border-teal-200 rounded-xl p-4">
                                <div className="flex items-start gap-3">
                                    <CheckCircle size={24} className="text-teal-600 flex-shrink-0 mt-1" />
                                    <div>
                                        <h3 className="font-bold text-dark text-lg mb-1">{result.name}</h3>
                                        <p className="text-sm text-gray-600">Match found with high confidence</p>
                                    </div>
                                </div>
                            </div>

                            {/* Physical Characteristics */}
                            <div>
                                <h4 className="font-semibold text-dark mb-2">Physical Characteristics</h4>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="bg-gray-50 p-3 rounded-lg">
                                        <div className="text-xs text-gray-500 mb-1">Shape</div>
                                        <div className="font-medium text-dark">{result.shape}</div>
                                    </div>
                                    <div className="bg-gray-50 p-3 rounded-lg">
                                        <div className="text-xs text-gray-500 mb-1">Color</div>
                                        <div className="font-medium text-dark">{result.color}</div>
                                    </div>
                                    <div className="bg-gray-50 p-3 rounded-lg col-span-2">
                                        <div className="text-xs text-gray-500 mb-1">Imprint</div>
                                        <div className="font-medium text-dark">{result.imprint}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Uses */}
                            <div>
                                <h4 className="font-semibold text-dark mb-2">Uses</h4>
                                <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{result.uses}</p>
                            </div>

                            {/* Dosage */}
                            <div>
                                <h4 className="font-semibold text-dark mb-2">Typical Dosage</h4>
                                <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{result.dosage}</p>
                            </div>

                            {/* Warnings */}
                            <div>
                                <h4 className="font-semibold text-dark mb-2 flex items-center gap-2">
                                    <AlertCircle size={18} className="text-orange-500" />
                                    Important Warnings
                                </h4>
                                <ul className="space-y-2">
                                    {result.warnings.map((warning, index) => (
                                        <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                                            <span className="text-orange-500 mt-1">•</span>
                                            <span>{warning}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Disclaimer */}
                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                <p className="text-xs text-gray-600">
                                    <strong>Disclaimer:</strong> This is for informational purposes only. Always consult your healthcare provider before taking any medication.
                                </p>
                            </div>

                            <button
                                onClick={handleReset}
                                className="w-full border-2 border-gray-200 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors"
                            >
                                Identify Another Pill
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
