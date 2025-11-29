import React, { useState, useCallback } from 'react';
import { X, Upload as UploadIcon, Tag } from 'lucide-react';

interface UploadDocumentModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const UploadDocumentModal: React.FC<UploadDocumentModalProps> = ({ isOpen, onClose }) => {
    const [dragActive, setDragActive] = useState(false);
    const [documentType, setDocumentType] = useState('Prescription');
    const [tags, setTags] = useState('');
    const [notes, setNotes] = useState('');

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            // Handle file upload
            console.log('Files dropped:', e.dataTransfer.files);
        }
    }, []);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-dark">Upload Document</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Drag & Drop Area */}
                    <div
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${dragActive
                                ? 'border-primary bg-primary/5'
                                : 'border-gray-200 bg-gray-50 hover:border-primary/50'
                            }`}
                    >
                        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <UploadIcon size={32} className="text-primary" />
                        </div>
                        <h3 className="text-lg font-bold text-dark mb-2">Drag & drop files here</h3>
                        <p className="text-gray-500 mb-1">or click to browse</p>
                        <p className="text-sm text-gray-400">
                            Supported: PDF, JPG, PNG, DOCX • Max 10MB per file
                        </p>
                        <input
                            type="file"
                            className="hidden"
                            id="file-upload"
                            multiple
                            accept=".pdf,.jpg,.jpeg,.png,.docx"
                        />
                        <label
                            htmlFor="file-upload"
                            className="inline-block mt-4 px-6 py-2 bg-primary/10 text-primary font-medium rounded-lg hover:bg-primary/20 transition-colors cursor-pointer"
                        >
                            Browse Files
                        </label>
                    </div>

                    {/* Document Type */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Document Type
                        </label>
                        <select
                            value={documentType}
                            onChange={(e) => setDocumentType(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        >
                            <option>Prescription</option>
                            <option>Lab Report</option>
                            <option>Medical Record</option>
                            <option>Insurance Document</option>
                            <option>Vaccination Record</option>
                            <option>Other</option>
                        </select>
                    </div>

                    {/* Tags */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Tags
                        </label>
                        <div className="relative">
                            <Tag className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Add tags..."
                                value={tags}
                                onChange={(e) => setTags(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Notes */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Notes (Optional)
                        </label>
                        <textarea
                            placeholder="Add any additional notes about this document..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            rows={4}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100">
                    <button
                        onClick={onClose}
                        className="px-6 py-3 text-gray-700 font-medium rounded-xl hover:bg-gray-100 transition-colors"
                    >
                        Cancel
                    </button>
                    <button className="px-6 py-3 bg-primary text-white font-medium rounded-xl hover:bg-teal-600 transition-colors">
                        Upload Document
                    </button>
                </div>
            </div>
        </div>
    );
};
