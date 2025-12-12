import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, PenTool, BookOpen, CheckCircle } from 'lucide-react';
import { Link } from 'react-router';
import { use } from 'react';
import { AuthContext } from '../provider/AuthProvider';

const Hero = () => {
    const {user} = use(AuthContext);
    
    return (
        <section className="relative w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-green-50 overflow-hidden px-4 py-12">
           

            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                
                {/* Left: Text Content */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-left space-y-8"
                >
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm border border-green-100"
                    >
                        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-green-700 font-medium">Digital Note Taking, Reimagined</span>
                    </motion.div>
                    
                    <motion.h1 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight"
                    >
                        Think <span className="text-green-600">Clear.</span>
                        <br />
                        Write <span className="text-amber-600">Natural.</span>
                    </motion.h1>
                    
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl text-gray-600 max-w-lg leading-relaxed"
                    >
                        A calm, distraction-free space for your thoughts. Organize your university life, personal ideas, and tasks with the simplicity of paper.
                    </motion.p>
                    
                    {/* Features List */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="space-y-3"
                    >
                        <div className="flex items-center gap-3">
                            <CheckCircle className="text-green-500" size={20} />
                            <span className="text-gray-700">Clean & Simple Interface</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <CheckCircle className="text-green-500" size={20} />
                            <span className="text-gray-700">Organize by Categories</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <CheckCircle className="text-green-500" size={20} />
                            <span className="text-gray-700">Cloud Sync</span>
                        </div>
                    </motion.div>
                    
                    {/* CTA Buttons */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-wrap items-center gap-4 pt-4"
                    >
                        {user ? (
                            <Link to="/create-note">
                                <motion.button 
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="group px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl font-semibold shadow-lg shadow-green-500/30 flex items-center gap-3 hover:shadow-xl hover:shadow-green-500/40 transition-shadow"
                                >
                                    <span>Start Writing</span>
                                    <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                                </motion.button>
                            </Link>
                        ) : (
                            <Link to="/signup">
                                <motion.button 
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="group px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl font-semibold shadow-lg shadow-green-500/30 flex items-center gap-3 hover:shadow-xl hover:shadow-green-500/40 transition-shadow"
                                >
                                    <span>Get Started Free</span>
                                    <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                                </motion.button>
                            </Link>
                        )}
                        
                    </motion.div>
                </motion.div>

                {/* Right: Visual Design */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    {/* Main Note Card */}
                    <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 rotate-[-2deg] z-30 transform hover:rotate-0 transition-transform duration-500">
                        {/* Card Header */}
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                    <PenTool className="text-green-600" size={20} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">My Notes</h3>
                                    <p className="text-sm text-gray-500">Today, 2:30 PM</p>
                                </div>
                            </div>
                            <div className="w-8 h-8 bg-green-500/10 rounded-full flex items-center justify-center">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            </div>
                        </div>
                        
                        {/* Note Content */}
                        <div className="space-y-4">
                            <div className="text-xl font-medium text-gray-800">Project Ideas & Notes</div>
                            <div className="space-y-3">
                                <div className="w-full h-3 bg-gray-100 rounded-full"></div>
                                <div className="w-4/5 h-3 bg-gray-100 rounded-full"></div>
                                <div className="w-3/5 h-3 bg-gray-100 rounded-full"></div>
                            </div>
                            <div className="pt-4">
                                <div className="w-full h-40 bg-gradient-to-br from-green-50 to-amber-50 rounded-xl border border-green-100 flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="text-4xl mb-2">📝</div>
                                        <p className="text-gray-600 font-medium">Your thoughts here...</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Floating Image */}
                        <motion.img
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            src="/hand.png"
                            alt="Note Taking Illustration"
                            className="absolute -top-6 -right-6 w-32 h-32 object-cover rounded-xl shadow-2xl border-4 border-white z-40 transform rotate-6 hover:rotate-12 transition-transform duration-300"
                        />
                    </div>
                    
                    {/* Background Cards (Stack Effect) */}
                    <motion.div 
                        animate={{ 
                            y: [0, -10, 0],
                            rotate: [4, 6, 4]
                        }}
                        transition={{ 
                            repeat: Infinity,
                            duration: 6,
                            ease: "easeInOut"
                        }}
                        className="absolute top-8 right-8 w-full h-full bg-amber-50/80 rounded-2xl shadow-lg border border-amber-100 -z-10"
                    ></motion.div>
                    
                    <motion.div 
                        animate={{ 
                            y: [0, -5, 0],
                            rotate: [2, 4, 2]
                        }}
                        transition={{ 
                            repeat: Infinity,
                            duration: 5,
                            ease: "easeInOut",
                            delay: 0.2
                        }}
                        className="absolute top-4 right-4 w-full h-full bg-green-50/60 rounded-2xl shadow-md border border-green-100 -z-20"
                    ></motion.div>
                    
                    <motion.div 
                        animate={{ 
                            scale: [1, 1.1, 1],
                            opacity: [0.3, 0.5, 0.3]
                        }}
                        transition={{ 
                            repeat: Infinity,
                            duration: 4,
                            ease: "easeInOut"
                        }}
                        className="absolute top-1/2 -right-4 w-16 h-16 bg-amber-100/40 rounded-lg rotate-45"
                    ></motion.div>
                </motion.div>
            </div>
            
          
        </section>
    );
};

export default Hero;