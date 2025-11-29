import React, { useState, useRef } from 'react';
import { Camera, X, Check } from 'lucide-react';

export const Scanner: React.FC = () => {
    const [isScanning, setIsScanning] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const startCamera = async () => {
        setIsScanning(true);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            console.error("Error accessing camera:", err);
        }
    };

    const stopCamera = () => {
        setIsScanning(false);
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    };

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Prescription Scanner</h2>

            {!isScanning ? (
                <button
                    onClick={startCamera}
                    className="bg-primary text-white px-6 py-3 rounded-xl flex items-center gap-2 font-bold"
                >
                    <Camera size={24} />
                    Start Scanning
                </button>
            ) : (
                <div className="relative bg-black rounded-2xl overflow-hidden aspect-[3/4] max-w-sm mx-auto">
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full h-full object-cover"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 border-2 border-primary/50 m-8 rounded-lg pointer-events-none">
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-primary"></div>
                        <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-primary"></div>
                        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-primary"></div>
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-primary"></div>
                    </div>

                    <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-8">
                        <button
                            onClick={stopCamera}
                            className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white/30"
                        >
                            <X size={24} />
                        </button>
                        <button
                            className="w-16 h-16 bg-white rounded-full border-4 border-primary flex items-center justify-center"
                            onClick={() => {
                                // Capture logic
                                stopCamera();
                            }}
                        >
                            <div className="w-12 h-12 bg-primary rounded-full"></div>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
