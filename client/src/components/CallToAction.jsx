import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router';
import { Sparkles, TrendingUp, Users, Award } from 'lucide-react';
import { AuthContext } from '../provider/AuthProvider';

const CallToAction = () => {
  const { user } = useContext(AuthContext);
  
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          animate={{ 
            y: [0, -30, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 20, 
            ease: "linear" 
          }}
          className="absolute top-20 left-10 w-40 h-40 rounded-full bg-gradient-to-br from-green-500/5 to-emerald-500/10 blur-3xl"
        />
        <motion.div 
          animate={{ 
            y: [0, 20, 0],
            x: [0, 10, 0]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 15, 
            ease: "easeInOut" 
          }}
          className="absolute bottom-20 right-10 w-60 h-60 rounded-full bg-gradient-to-br from-amber-500/5 to-orange-500/10 blur-3xl"
        />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Main CTA Card */}
          <div className="bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 rounded-3xl p-8 md:p-16 text-center relative overflow-hidden shadow-2xl shadow-green-900/30">
            
            {/* Floating Icons */}
            <Sparkles className="absolute top-6 right-6 text-white/20 w-12 h-12" />
            <Award className="absolute bottom-6 left-6 text-white/20 w-12 h-12" />
            
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-white rounded-full"></div>
              <div className="absolute bottom-1/4 right-1/4 w-24 h-24 border-2 border-white rounded-full"></div>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto">
              {/* Badge */}
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring" }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-8"
              >
                <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
                <span className="text-white text-sm font-semibold">
                  {user ? 'Welcome Back!' : 'Join Our Community'}
                </span>
              </motion.div>

              {/* Heading */}
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                {user ? (
                  <>
                    Continue Your <span className="text-green-200">Productive</span> Journey
                  </>
                ) : (
                  <>
                    Start Your <span className="text-green-200">Productive</span> Journey
                  </>
                )}
              </h2>

              {/* Description */}
              <p className="text-xl text-green-100/90 mb-10 max-w-2xl mx-auto leading-relaxed">
                {user 
                  ? "Keep organizing your thoughts and ideas. Your notes are waiting for you."
                  : "Join thousands of students and professionals who have switched to a calmer, more organized way of working."
                }
              </p>

              {/* Stats (only show for non-logged in users) */}
              {!user && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-wrap justify-center gap-8 mb-10"
                >
                  <div className="flex items-center gap-3 text-white">
                    <div className="p-2 bg-white/20 rounded-lg">
                      <Users className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <div className="text-2xl font-bold">10K+</div>
                      <div className="text-sm text-green-100/80">Active Users</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <div className="p-2 bg-white/20 rounded-lg">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <div className="text-2xl font-bold">98%</div>
                      <div className="text-sm text-green-100/80">Productivity Boost</div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Action Buttons */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
              >
                {user ? (
                  <>
                    <Link to="/add-note" className="w-full sm:w-auto">
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-white to-gray-100 text-green-700 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-white/20 transition-all duration-300 flex items-center justify-center gap-3"
                      >
                        <span>Create New Note</span>
                        <div className="w-2 h-2 bg-green-600 rounded-full group-hover:scale-150 transition-transform" />
                      </motion.button>
                    </Link>
                    <Link to="/my-notes" className="w-full sm:w-auto">
                      <button className="w-full sm:w-auto px-10 py-4 bg-transparent border-2 border-white/30 text-white rounded-2xl font-bold hover:bg-white/10 hover:border-white/50 transition-all duration-300 backdrop-blur-sm">
                        View My Notes
                      </button>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/signup" className="w-full sm:w-auto">
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-white to-gray-100 text-green-700 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-white/20 transition-all duration-300 flex items-center justify-center gap-3"
                      >
                        <span>Create Free Account</span>
                        <div className="w-2 h-2 bg-green-600 rounded-full group-hover:scale-150 transition-transform" />
                      </motion.button>
                    </Link>
                    
                  </>
                )}
              </motion.div>

              {/* Footer Text */}
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="text-green-200/80 text-sm tracking-wide uppercase font-semibold flex items-center justify-center gap-2"
              >
                {user ? (
                  <>
                    <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
                    Your Notes Are Securely Stored
                  </>
                ) : (
                  <>
                    <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
                    No Credit Card Required • Free for Students
                  </>
                )}
              </motion.p>
            </div>
          </div>

          {/* Decorative Bottom Element */}
          <motion.div 
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              rotate: {
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              },
              scale: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
            className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-32 h-12 bg-gradient-to-r from-green-500/30 to-emerald-500/30 backdrop-blur-sm rounded-full"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;