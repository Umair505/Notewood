import React from 'react';
import { BookOpen, PenTool } from 'lucide-react';

const Loading = () => {
    return (
        <div className="fixed inset-0 bg-gradient-to-br from-gray-50 to-green-50 flex flex-col justify-center items-center z-50">
            {/* Animated Loading Container */}
            <div className="relative">
                {/* Outer Spinning Ring */}
                <div className="animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-green-200"></div>
                
                {/* Inner Spinning Ring */}
                <div className="absolute top-4 left-4 animate-spin rounded-full h-24 w-24 border-t-4 border-b-4 border-emerald-300" style={{ animationDirection: 'reverse' }}></div>
                
                {/* Center Icon Container */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                        {/* Pulsing Background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full animate-ping opacity-20"></div>
                        
                        {/* Icon */}
                        <div className="relative z-10 p-4 bg-white rounded-full shadow-lg">
                            <PenTool className="w-8 h-8 text-green-600" />
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Loading Text */}
            <div className="mt-8 text-center space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 font-poppins">
                    Loading Note<span className="text-green-600">Wood</span>
                </h3>
                
                <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
                
                <p className="text-gray-600 max-w-md text-center px-4">
                    Preparing your calm, distraction-free note-taking experience...
                </p>
                
                {/* Decorative Elements */}
                <div className="flex justify-center gap-4 mt-6 opacity-50">
                    <BookOpen className="w-5 h-5 text-green-400" />
                    <div className="w-6 h-1 bg-gradient-to-r from-green-300 to-emerald-400 rounded-full"></div>
                    <BookOpen className="w-5 h-5 text-emerald-400" />
                </div>
            </div>
            
            {/* Background Dots Pattern */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-green-200 rounded-full opacity-20"></div>
                <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-emerald-200 rounded-full opacity-20"></div>
                <div className="absolute bottom-1/4 left-1/3 w-4 h-4 bg-green-200 rounded-full opacity-20"></div>
                <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-emerald-200 rounded-full opacity-20"></div>
            </div>
        </div>
    );
};

export default Loading;