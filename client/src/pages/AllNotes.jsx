import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  FileText, 
  Download, 
  Calendar, 
  User, 
  Filter, 
  Tag 
} from 'lucide-react';

const AllNotes = () => {
  const [notes, setNotes] = useState([]);
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Lecture', 'Assignment', 'Lab Report', 'Project', 'Research', 'Personal'];

  // Base URL for backend images/files
  // Fixed: Removed import.meta to prevent build warnings in this environment
  const BASE_URL = 'http://localhost:5000';

  useEffect(() => {
    fetchNotes();
  }, []);

  useEffect(() => {
    filterNotes();
  }, [searchQuery, selectedCategory, notes]);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${BASE_URL}/notes`);
      setNotes(response.data);
      setFilteredNotes(response.data);
    } catch (err) {
      console.error("Error fetching notes:", err);
      setError("Failed to load notes. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const filterNotes = () => {
    let result = notes;

    // Filter by Category
    if (selectedCategory !== 'All') {
      result = result.filter(note => note.category === selectedCategory);
    }

    // Filter by Search Query
    if (searchQuery) {
      result = result.filter(note => 
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredNotes(result);
  };

  // Helper to get category color
  const getCategoryColor = (category) => {
    switch(category) {
      case 'Lecture': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Assignment': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Lab Report': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Project': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] font-inter py-8 px-4 sm:px-6 lg:px-8">
      
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-[#1E1E1E] font-poppins mb-3">
            Community <span className="text-[#2E7D32]">Notes</span>
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Explore shared knowledge, lectures, and resources from the community.
          </p>
        </motion.div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-200">
          
          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search by title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20 focus:border-[#2E7D32] transition-all"
            />
          </div>

          {/* Category Filters */}
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all border ${
                  selectedCategory === cat
                    ? 'bg-[#2E7D32] text-white border-[#2E7D32] shadow-md shadow-green-900/10'
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto">
        {loading ? (
          // Loading Skeleton
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="bg-white h-64 rounded-2xl p-6 shadow-sm animate-pulse border border-gray-100">
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-500 text-lg">{error}</p>
          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <FileText className="mx-auto h-16 w-16 text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">No notes found</h3>
            <p className="text-gray-500">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredNotes.map((note) => (
                <motion.div
                  layout
                  key={note._id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-200 transition-all duration-300 flex flex-col justify-between group h-full"
                >
                  <div>
                    {/* Top Meta: Category & Date */}
                    <div className="flex justify-between items-start mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getCategoryColor(note.category)}`}>
                        {note.category}
                      </span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Calendar size={12} />
                        {new Date(note.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-xl font-bold text-[#1E1E1E] mb-2 font-poppins line-clamp-2 group-hover:text-[#2E7D32] transition-colors">
                      {note.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-6">
                      {note.description}
                    </p>
                  </div>

                  {/* Bottom Meta: User & File Action */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 border border-gray-200">
                        <User size={14} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-medium text-gray-700">
                          {note.userName}
                        </span>
                        <span className="text-[10px] text-gray-400">Author</span>
                      </div>
                    </div>

                    {/* File Download Button */}
                    {note.fileUrl && (
                      <a 
                        href={`${BASE_URL}${note.fileUrl}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-[#2E7D32] hover:text-white transition-colors border border-gray-200 hover:border-[#2E7D32] tooltip-trigger"
                        title="View/Download Attachment"
                      >
                        <Download size={18} />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AllNotes;