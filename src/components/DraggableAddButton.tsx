import React, { useState, useRef, useEffect } from 'react';
import { Plus } from 'lucide-react';

interface DraggableAddButtonProps {
    onClick: () => void;
    label?: string;
}

export const DraggableAddButton: React.FC<DraggableAddButtonProps> = ({ onClick, label = 'Add Reminder' }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const buttonRef = useRef<HTMLDivElement>(null);

    // Initialize position to bottom-right
    useEffect(() => {
        const savedPosition = localStorage.getItem('addButtonPosition');
        if (savedPosition) {
            setPosition(JSON.parse(savedPosition));
        } else {
            // Default position: bottom-right with some padding
            setPosition({
                x: window.innerWidth - 90,
                y: window.innerHeight - 90
            });
        }
    }, []);

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setDragStart({
            x: e.clientX - position.x,
            y: e.clientY - position.y
        });
    };

    const handleMouseMove = (e: MouseEvent) => {
        if (!isDragging) return;

        const newX = e.clientX - dragStart.x;
        const newY = e.clientY - dragStart.y;

        // Keep button within viewport bounds
        const maxX = window.innerWidth - 70;
        const maxY = window.innerHeight - 70;

        const boundedX = Math.max(20, Math.min(newX, maxX));
        const boundedY = Math.max(20, Math.min(newY, maxY));

        setPosition({ x: boundedX, y: boundedY });
    };

    const handleMouseUp = () => {
        if (isDragging) {
            setIsDragging(false);
            // Save position to localStorage
            localStorage.setItem('addButtonPosition', JSON.stringify(position));
        }
    };

    const handleClick = () => {
        // Only trigger onClick if not dragging
        if (!isDragging) {
            onClick();
        }
    };

    useEffect(() => {
        if (isDragging) {
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
            return () => {
                document.removeEventListener('mousemove', handleMouseMove);
                document.removeEventListener('mouseup', handleMouseUp);
            };
        }
    }, [isDragging, dragStart, position]);

    return (
        <div
            ref={buttonRef}
            className="fixed z-50"
            style={{
                left: `${position.x}px`,
                top: `${position.y}px`,
                cursor: isDragging ? 'grabbing' : 'grab'
            }}
        >
            <div className="flex flex-col items-center gap-2">
                {/* Label */}
                <span className="text-sm font-medium text-primary whitespace-nowrap">
                    {label}
                </span>

                {/* Circular Button */}
                <button
                    onMouseDown={handleMouseDown}
                    onClick={handleClick}
                    className={`w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 ${isDragging ? 'scale-110' : ''}`}
                    style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
                >
                    <Plus size={28} />
                </button>

                {/* Drag hint tooltip */}
                {!isDragging && (
                    <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1 rounded opacity-0 hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                        Drag to move
                    </div>
                )}
            </div>
        </div>
    );
};
