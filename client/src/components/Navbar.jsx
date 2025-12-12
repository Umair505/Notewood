import React, { useState, useRef, useEffect, useContext, createContext } from "react";
import { NavLink } from "react-router";
import toast from "react-hot-toast";
// import { AuthContext } from "../../provider/AuthProvider"; // Uncomment in real project
import { 
  Menu, 
  X, 
  LogOut, 
  User, 
  BookOpen, 
  PlusCircle, 
  Layout, 
  ChevronDown, 
  BookOpenIcon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { AuthContext } from "../provider/AuthProvider";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const handleLogout = () => {
    logout()
      .then(() => {
        toast.success("Logged out successfully");
        setIsProfileOpen(false);
      })
      .catch((error) => {
        toast.error(error.message || "Logout failed");
      });
  };

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Navigation Links Configuration
  const navLinks = [
    { name: "Home", path: "/", icon: <Layout size={18} /> },
    ...(user ? [
      { name: "My Notes", path: "/my-notes", icon: <BookOpen size={18} /> },
      { name: "Add Note", path: "/add-note", icon: <PlusCircle size={18} /> },
      { name: "All Notes", path: "/all-notes", icon: <BookOpenIcon size={18} /> },
    ] : [])
  ];

  // Helper for Nav Link Styles (Desktop)
  const getNavLinkStyle = ({ isActive }) =>
    `relative px-4 py-2 text-sm font-medium transition-all duration-200 flex items-center gap-2 rounded-lg group ${
      isActive 
        ? "text-white bg-[#2E7D32] shadow-lg shadow-[#2E7D32]/20" 
        : "text-gray-300 hover:text-white hover:bg-white/5"
    }`;

  return (
    <header className="bg-[#1E1E1E] sticky top-0 z-50 border-b border-gray-800 shadow-md font-inter">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo Section */}
          <div className="flex items-center">
            <NavLink to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-[#2E7D32] rounded-lg group-hover:bg-[#256628] transition-colors">
                <BookOpen className="text-white h-5 w-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight font-poppins">
                NoteWood<span className="text-[#2E7D32]">.</span>
              </span>
            </NavLink>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <NavLink key={link.path} to={link.path} className={getNavLinkStyle}>
                {link.icon}
                <span>{link.name}</span>
              </NavLink>
            ))}
          </nav>

          {/* Auth / Profile Section */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-3 pl-3 pr-2 py-1.5 rounded-full border border-gray-700 bg-white/5 hover:bg-white/10 transition-all focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
                >
                  <img
                    src={user?.photoURL || "https://i.ibb.co/5GzXkwq/user.png"} // Fallback image
                    alt="Profile"
                    className="h-8 w-8 rounded-full object-cover border border-gray-600"
                    onError={(e) => {
                      e.currentTarget.src = "https://i.ibb.co/5GzXkwq/user.png";
                    }}
                  />
                  <span className="text-sm font-medium text-gray-200 max-w-[100px] truncate">
                    {user?.displayName?.split(' ')[0] || 'User'}
                  </span>
                  <ChevronDown size={14} className={`text-gray-400 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-56 rounded-xl bg-white shadow-xl py-2 z-50 border border-gray-100 overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
                        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Signed in as</p>
                        <p className="text-sm font-medium text-gray-900 truncate">{user?.email}</p>
                      </div>
                      
                      <div className="p-1">
                        <NavLink
                          to="/my-notes"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-[#2E7D32] rounded-lg transition-colors"
                        >
                          <BookOpen size={16} className="mr-2" />
                          My Desk
                        </NavLink>
                        {/* Add more profile links here if needed */}
                      </div>

                      <div className="border-t border-gray-100 p-1 mt-1">
                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <LogOut size={16} className="mr-2" />
                          Sign out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <NavLink
                  to="/login"
                  className="text-gray-300 hover:text-white font-medium text-sm px-3 py-2 transition-colors"
                >
                  Log in
                </NavLink>
                <NavLink
                  to="/signup"
                  className="bg-[#2E7D32] hover:bg-[#256628] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all shadow-lg shadow-[#2E7D32]/20 hover:shadow-[#2E7D32]/40"
                >
                  Get Started
                </NavLink>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#1E1E1E] border-t border-gray-800 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {/* Mobile Nav Links */}
              <div className="space-y-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        isActive
                          ? "bg-[#2E7D32] text-white"
                          : "text-gray-400 hover:bg-white/5 hover:text-white"
                      }`
                    }
                  >
                    {link.icon}
                    {link.name}
                  </NavLink>
                ))}
              </div>

              {/* Mobile Auth Section */}
              <div className="pt-4 border-t border-gray-800">
                {user ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-xl">
                      <img
                         src={user?.photoURL || "https://i.ibb.co/5GzXkwq/user.png"}
                         alt="Profile"
                         className="h-10 w-10 rounded-full border border-gray-600"
                      />
                      <div className="overflow-hidden">
                        <p className="text-white font-medium truncate">{user?.displayName}</p>
                        <p className="text-gray-400 text-sm truncate">{user?.email}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 text-red-400 bg-red-400/10 hover:bg-red-400/20 rounded-xl font-medium transition-colors"
                    >
                      <LogOut size={18} />
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <NavLink
                      to="/login"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex justify-center py-3 px-4 rounded-xl border border-gray-700 text-gray-300 font-medium hover:bg-gray-800 hover:text-white transition-colors"
                    >
                      Log In
                    </NavLink>
                    <NavLink
                      to="/signup"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex justify-center py-3 px-4 rounded-xl bg-[#2E7D32] text-white font-medium hover:bg-[#256628] transition-colors"
                    >
                      Sign Up
                    </NavLink>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;