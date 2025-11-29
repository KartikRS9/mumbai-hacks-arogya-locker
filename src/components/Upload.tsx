import React, { useState } from 'react';
import { FileUp, FileText, X } from 'lucide-react';

export const Upload: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Upload Document</h2>

            {!file ? (
                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
                    <input
                        type="file"
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        onChange={handleFileChange}
                        accept=".pdf,.jpg,.jpeg,.png"
                    />
                    <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <FileUp size={32} />
                    </div>
                    <h3 className="font-semibold text-dark mb-1">Click to upload or drag and drop</h3>
                    <p className="text-gray-500 text-sm">PDF, JPG, PNG up to 10MB</p>
                </div>
            ) : (
                <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-blue-500 shadow-sm">
                        <FileText size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-dark truncate">{file.name}</h4>
                        <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                    <button
                        onClick={() => setFile(null)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>
            )}

            <div className="mt-6">
                <button
                    disabled={!file}
                    className="w-full bg-primary disabled:bg-gray-300 text-white font-bold py-3 rounded-xl transition-colors"
                >
                    Upload to Health Locker
                </button>
            </div>
        </div>
    );
};
