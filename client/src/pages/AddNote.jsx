import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-hot-toast';
import { PenTool, UploadCloud, Tag, Type, FileText, X, Pin } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { AuthContext } from '../provider/AuthProvider';


const AddNote = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  // States
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [file, setFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileName, setFileName] = useState('');

  // Categories
  const categories = [
    'Lecture', 'Assignment', 'Lab Report', 'Project', 'Research', 'Personal'
  ];

  // Handle File Change
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error('File size must be less than 5MB');
        return;
      }
      setFile(selectedFile);
      setFileName(selectedFile.name);
    }
  };

  // Remove Selected File
  const removeFile = () => {
    setFile(null);
    setFileName('');
    const fileInput = document.getElementById('file-upload');
    if (fileInput) fileInput.value = '';
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title || !description || !category) {
      toast.error('Please fill all required fields');
      return;
    }

    setIsSubmitting(true);

    try {

      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('category', category);
      formData.append('userEmail', user?.email || 'anonymous@user.com');
      formData.append('userName', user?.displayName || 'Anonymous');
      
      if (file) {
        formData.append('file', file);
      }

      const url = `http://localhost:5000/notes`;
      
      const response = await axios.post(url, formData);

      console.log('Server Response:', response.data);

      toast.success('Note pinned successfully!');
      
      // Reset form
      setTitle('');
      setDescription('');
      setCategory('');
      removeFile();
      
      // Navigate
      setTimeout(() => navigate('/my-notes'), 1500);
      
    } catch (err) {
      console.error('Error saving note:', err);
      toast.error('Failed to save note. Please check backend connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 py-8 px-4 font-inter flex justify-center items-start">
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl"
      >
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 text-center"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Create New <span className="text-green-600">Note</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Organize your thoughts, lectures, and ideas in one place
          </p>
        </motion.div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
          
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-8 py-6 flex items-center gap-4">
            <motion.div 
              animate={{ rotate: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="p-3 bg-white/20 rounded-xl backdrop-blur-sm"
            >
              <PenTool size={24} className="text-white" />
            </motion.div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white">Draft Your Note</h2>
              <p className="text-green-100 text-sm">Capture your thoughts before they fade away</p>
            </div>
            <div className="hidden md:block">
              <div className="px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm text-white text-sm">
                {user?.displayName || 'Guest'}
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-3"
              >
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <div className="p-2 bg-green-100 rounded-lg text-green-600">
                    <Type size={16} />
                  </div>
                  <span>Note Title</span>
                  <span className="text-red-500 ml-auto">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Introduction to Algorithms - Lecture 1"
                  className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all font-medium text-gray-800 placeholder-gray-400 text-lg"
                  required
                />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-3"
              >
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
                    <Tag size={16} />
                  </div>
                  <span>Category</span>
                  <span className="text-red-500 ml-auto">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`py-3 px-4 rounded-xl text-sm font-medium border transition-all flex items-center justify-center gap-2 ${
                        category === cat 
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white border-green-500 shadow-lg shadow-green-500/20 transform scale-105' 
                          : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                      }`}
                    >
                      <div className={`w-2 h-2 rounded-full ${category === cat ? 'bg-white' : 'bg-gray-300'}`}></div>
                      {cat}
                    </button>
                  ))}
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="space-y-3"
              >
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <FileText size={16} />
                  </div>
                  <span>Note Content</span>
                  <span className="text-red-500 ml-auto">*</span>
                </label>
                <div className="relative">
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows="8"
                    placeholder="Write your key points, summary, or thoughts here..."
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all text-gray-700 placeholder-gray-400 resize-none leading-relaxed text-lg"
                    required
                  />
                  <div className="absolute bottom-3 right-3 text-xs text-gray-400">
                    {description.length}/5000
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="space-y-3"
              >
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                    <UploadCloud size={16} />
                  </div>
                  <span>Attach File (Optional)</span>
                </label>
                
                {!file ? (
                  <div className="relative">
                    <input
                      type="file"
                      onChange={handleFileChange}
                      className="hidden"
                      id="file-upload"
                      accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    />
                    <label
                      htmlFor="file-upload"
                      className="flex flex-col items-center justify-center border-3 border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors p-10 cursor-pointer group"
                    >
                      <div className="p-4 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full mb-4 group-hover:scale-110 transition-transform">
                        <UploadCloud size={28} className="text-purple-500" />
                      </div>
                      <p className="text-gray-700 font-medium mb-1">Drop your files here</p>
                      <p className="text-sm text-gray-500">or click to browse</p>
                      <p className="text-xs mt-2 text-gray-400">Supports PDF, JPG, PNG, DOC (Max 5MB)</p>
                    </label>
                  </div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center justify-between p-5 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl"
                  >
                    <div className="flex items-center gap-4 overflow-hidden">
                      <div className="p-3 bg-white rounded-xl shadow-sm text-green-600">
                        <FileText size={24} />
                      </div>
                      <div className="truncate">
                        <p className="text-sm font-bold text-gray-800 truncate">{fileName}</p>
                        <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(1)} KB • Ready to upload</p>
                      </div>
                    </div>
                    <button 
                      type="button"
                      onClick={removeFile}
                      className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-lg transition-colors"
                    >
                      <X size={20} />
                    </button>
                  </motion.div>
                )}
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="pt-6"
              >
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-5 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-3 transition-all ${
                    isSubmitting 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white hover:shadow-xl hover:shadow-green-500/30 active:scale-[0.98]'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Saving Note...
                    </>
                  ) : (
                    <>
                      <Pin size={20} />
                      Pin Note to Board
                    </>
                  )}
                </button>
                
                <p className="text-center text-sm text-gray-500 mt-4">
                  Your note will be automatically saved and synced
                </p>
              </motion.div>

            </form>
          </div>
        </div>

       
      </motion.div>
    </div>
  );
};

export default AddNote;