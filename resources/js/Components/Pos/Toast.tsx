import { useEffect } from 'react';

interface ToastProps {
    message: string;
    isVisible: boolean;
    onClose: () => void;
}

export default function Toast({ message, isVisible, onClose }: ToastProps) {
    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(() => {
                onClose();
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [isVisible, onClose]);

    return (
        <div 
            className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-[70] transition-all duration-500 ease-out flex items-center gap-3 px-5 py-3.5 bg-white border border-green-100 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] ${
                isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0 pointer-events-none'
            }`}
        >
            <div className="w-8 h-8 bg-green-50 text-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                </svg>
            </div>
            <span className="font-bold text-gray-800 text-sm whitespace-nowrap">{message}</span>
        </div>
    );
}