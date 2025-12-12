import React from 'react';
import { motion } from 'framer-motion';
import { Pin, FolderOpen, ShieldCheck, Zap, Sparkles, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: <FolderOpen size={28} />,
    title: "Smart Categorization",
    desc: "Group your notes into folders with our wood-tag system. Keep your academic life sorted and organized.",
    color: "from-amber-600 to-orange-700",
    bgGlow: "bg-amber-500/20",
    iconBg: "bg-gradient-to-br from-amber-100 to-orange-100",
    textColor: "text-amber-700",
    span: "col-span-1 md:col-span-2",
    pattern: "dots"
  },
  {
    icon: <Pin size={28} />,
    title: "Pin Important",
    desc: "Keep priority tasks on top. Never miss what matters most.",
    color: "from-green-600 to-emerald-700",
    bgGlow: "bg-green-500/20",
    iconBg: "bg-gradient-to-br from-green-100 to-emerald-100",
    textColor: "text-green-700",
    span: "col-span-1",
    pattern: "grid"
  },
  {
    icon: <ShieldCheck size={28} />,
    title: "Secure & Private",
    desc: "Your data is yours. End-to-end encrypted notes for complete peace of mind.",
    color: "from-slate-700 to-slate-900",
    bgGlow: "bg-slate-500/20",
    iconBg: "bg-gradient-to-br from-slate-100 to-gray-200",
    textColor: "text-slate-800",
    span: "col-span-1",
    pattern: "circles"
  },
  {
    icon: <Zap size={28} />,
    title: "Instant Sync",
    desc: "Write on your laptop, review on your phone. Seamless synchronization across all devices.",
    color: "from-yellow-500 to-amber-600",
    bgGlow: "bg-yellow-500/20",
    iconBg: "bg-gradient-to-br from-yellow-100 to-amber-100",
    textColor: "text-yellow-700",
    span: "col-span-1 md:col-span-2",
    pattern: "waves"
  },
];

const Features = () => {
  return (
    <section className="py-32 bg-gradient-to-b from-white via-gray-50 to-white px-4 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20 space-y-6"
        >
          <motion.div 
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4"
          >
            <Sparkles size={16} />
            Powerful Features
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 font-poppins leading-tight">
            Designed for{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-green-600">Focus</span>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="absolute bottom-2 left-0 h-3 bg-green-300/40 -z-0"
              ></motion.div>
            </span>
          </h2>
          
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Everything you need to stay productive, without the clutter.{' '}
            <span className="font-semibold text-gray-800">Minimal interface, maximum efficiency.</span>
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className={`${item.span} group relative`}
            >
              <div className="relative h-full p-8 lg:p-10 rounded-3xl border-2 border-gray-200 bg-white shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group-hover:border-gray-300 group-hover:-translate-y-2">
                
                {/* Gradient Glow on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                {/* Decorative Pattern Background */}
                <div className="absolute inset-0 opacity-[0.03]">
                  {item.pattern === 'dots' && (
                    <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                  )}
                  {item.pattern === 'grid' && (
                    <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                  )}
                  {item.pattern === 'circles' && (
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <pattern id="circles" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                          <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="1"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#circles)"/>
                    </svg>
                  )}
                  {item.pattern === 'waves' && (
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <pattern id="waves" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M0 20 Q10 10, 20 20 T40 20" fill="none" stroke="currentColor" strokeWidth="1"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#waves)"/>
                    </svg>
                  )}
                </div>

                {/* Top Corner Accent */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.color} opacity-10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700`}></div>
                
                {/* Icon Container */}
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`relative w-16 h-16 lg:w-20 lg:h-20 rounded-2xl ${item.iconBg} flex items-center justify-center mb-6 shadow-lg ${item.textColor} z-10`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity duration-300`}></div>
                  {item.icon}
                </motion.div>
                
                {/* Content */}
                <div className="relative z-10 space-y-3">
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 font-poppins group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-gray-700 transition-all duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-base lg:text-lg leading-relaxed">
                    {item.desc}
                  </p>
                  
                  {/* Learn More Link */}
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="pt-4 flex items-center gap-2 text-sm font-semibold text-gray-400 group-hover:text-gray-900 transition-colors"
                  >
                    <span>Explore feature</span>
                    <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                  </motion.div>
                </div>

                {/* Decorative Bottom Corner */}
                <div className={`absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr ${item.color} opacity-5 blur-2xl rounded-full translate-y-1/2 -translate-x-1/2`}></div>
                
                {/* Giant Background Icon */}
                <div className={`absolute -bottom-8 -right-8 ${item.textColor} opacity-[0.03] transform scale-[3] lg:scale-[3.5] rotate-12 group-hover:rotate-0 group-hover:scale-[4] transition-all duration-700`}>
                  {item.icon}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;