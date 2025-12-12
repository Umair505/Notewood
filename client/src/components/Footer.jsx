import React from 'react';
import { 
  BookOpen, 
  Quote
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1E1E1E] text-gray-300 pt-16 pb-8 border-t border-gray-800 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Content - Centered & Minimal */}
        <div className="flex flex-col items-center text-center space-y-10 mb-12">
          
          {/* Brand Section */}
          <div className="space-y-4 flex flex-col items-center">
            <div className="flex items-center gap-2 group">
              <div className="p-2 bg-[#2E7D32] rounded-lg text-white">
                <BookOpen size={24} />
              </div>
              <span className="text-3xl font-bold text-white font-poppins tracking-tight">
                Notewood<span className="text-[#2E7D32]">.</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
              Your digital desk for clarity. Organize thoughts, share knowledge, and grow together.
            </p>
          </div>

          {/* Motivation Section */}
          <div className="max-w-2xl mx-auto bg-white/5 border border-gray-700 rounded-2xl p-8 relative">
            <Quote className="absolute top-4 left-4 text-[#2E7D32]/20 w-10 h-10 -scale-x-100" />
            <div className="space-y-4 relative z-10">
               <p className="text-xl font-medium text-gray-200 font-poppins italic leading-relaxed">
                "Knowledge increases by sharing, not by saving. <br/> Take notes today to lead tomorrow."
              </p>
              <div className="w-16 h-1 bg-[#2E7D32] mx-auto rounded-full opacity-80"></div>
              <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">
                Study • Share • Succeed
              </p>
            </div>
            <Quote className="absolute bottom-4 right-4 text-[#2E7D32]/20 w-10 h-10" />
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Notewood. Built for Students.</p>
          <p>
            Developed by{' '}
            <a 
              href="https://www.linkedin.com/in/moinul505/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#2E7D32] hover:text-white font-medium transition-colors"
            >
              Team Neophyte
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
};

// Helper Component for Social Icons
const SocialLink = ({ href, icon }) => (
  <a 
    href={href} 
    className="text-gray-400 hover:text-[#2E7D32] transition-all transform hover:scale-110 duration-200"
  >
    {icon}
  </a>
);

export default Footer;