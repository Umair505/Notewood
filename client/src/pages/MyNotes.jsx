import React, { useState, useEffect, useContext, createContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../provider/AuthProvider'; 
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { 
  Trash2, 
  Edit, 
  FileText, 
  Calendar, 
  Download, 
  X, 
  Save,
  UploadCloud
} from 'lucide-react';
import Swal from 'sweetalert2';
import Features from '../components/Features';


const MyNotes = () => {
  const { user } = useContext(AuthContext);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Edit Modal States
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState(null);
  const [editFile, setEditFile] = useState(null); // New state for file update

  const BASE_URL = 'http://localhost:5000';
  
  const categories = ['Lecture', 'Assignment', 'Lab Report', 'Project', 'Research', 'Personal'];

  // Fetch User Specific Notes
  useEffect(() => {
    if (user?.email) {
      fetchMyNotes();
    }
  }, [user]);

  const fetchMyNotes = async () => {
    try {
      setLoading(true);
      // Passing email as query parameter
      const response = await axios.get(`${BASE_URL}/notes/user/${user.email}`);
      setNotes(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };


const handleDelete = async (id) => {
  const result = await Swal.fire({
    title: "Delete this note?",
    text: "This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it",
    cancelButtonText: "Cancel",
    reverseButtons: true,
  });

  if (!result.isConfirmed) return;

  try {
    await axios.delete(`${BASE_URL}/notes/${id}`);
    setNotes(notes.filter(note => note._id !== id));
    toast.success("Note deleted successfully");
  } catch (err) {
    console.error(err);
    toast.error("Failed to delete note");
  }
};


  // Handle Edit Click
  const openEditModal = (note) => {
    setCurrentNote(note);
    setEditFile(null); // Reset file state
    setIsEditOpen(true);
  };

  // Handle Update Submit
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('title', currentNote.title);
      formData.append('description', currentNote.description);
      formData.append('category', currentNote.category);
      
      // Only append file if user selected a new one
      if (editFile) {
        formData.append('file', editFile);
      }

      const response = await axios.put(`${BASE_URL}/notes/${currentNote._id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.data.modifiedCount > 0) {
        fetchMyNotes(); 
        toast.success("Note updated successfully!");
        setIsEditOpen(false);
      } else {
         toast.success("Note updated!");
         setIsEditOpen(false);
         fetchMyNotes();
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to update note");
    }
  };

  // Category Color Helper
  const getCategoryColor = (category) => {
    switch(category) {
      case 'Lecture': return 'bg-blue-100 text-blue-700';
      case 'Assignment': return 'bg-orange-100 text-orange-700';
      case 'Lab Report': return 'bg-purple-100 text-purple-700';
      case 'Project': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] font-inter py-10 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-[#1E1E1E] font-poppins">
              My <span className="text-[#2E7D32]">Desk</span>
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Manage your personal notes and archives.
            </p>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-200 text-sm font-medium text-gray-600">
            Total Notes: <span className="text-[#2E7D32] font-bold">{notes.length}</span>
          </div>
        </motion.div>

        {/* Content */}
        {loading ? (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {[1,2,3].map(n => (
               <div key={n} className="h-64 bg-gray-200 rounded-2xl animate-pulse"></div>
             ))}
           </div>
        ) : notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <div className="p-4 bg-green-50 rounded-full mb-4">
              <FileText size={32} className="text-[#2E7D32]" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">No notes yet</h3>
            <p className="text-gray-500 mb-6">Start by creating your first note.</p>
            <a href="/add-note" className="px-6 py-2 bg-[#2E7D32] text-white rounded-lg hover:bg-[#256628] transition-colors">
              Create Note
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {notes.map((note) => (
                <motion.div
                  layout
                  key={note._id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg border border-gray-100 transition-all duration-300 group relative"
                >
                  {/* Action Buttons (Absolute Position) */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => openEditModal(note)}
                      className="p-2 bg-gray-100 hover:bg-blue-50 text-gray-600 hover:text-blue-600 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit size={16} />
                    </button>
                    <button 
                      onClick={() => handleDelete(note._id)}
                      className="p-2 bg-gray-100 hover:bg-red-50 text-gray-600 hover:text-red-600 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {/* Note Content */}
                  <div className="mb-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 ${getCategoryColor(note.category)}`}>
                      {note.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1 pr-16">
                      {note.title}
                    </h3>
                    <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed h-[60px]">
                      {note.description}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center text-xs text-gray-400 gap-1">
                      <Calendar size={12} />
                      {new Date(note.createdAt).toLocaleDateString()}
                    </div>
                    {note.fileUrl && (
                      <a 
                        href={`${BASE_URL}${note.fileUrl}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-xs font-medium text-[#2E7D32] flex items-center gap-1 hover:underline"
                      >
                        <Download size={12} /> Attachment
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* --- EDIT MODAL --- */}
      <AnimatePresence>
        {isEditOpen && currentNote && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h3 className="font-bold text-lg text-gray-800">Edit Note</h3>
                <button onClick={() => setIsEditOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X size={20} />
                </button>
              </div>
              
              <form onSubmit={handleUpdate} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input 
                    type="text" 
                    value={currentNote.title}
                    onChange={(e) => setCurrentNote({...currentNote, title: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2E7D32]/20 focus:border-[#2E7D32] outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select 
                    value={currentNote.category}
                    onChange={(e) => setCurrentNote({...currentNote, category: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2E7D32]/20 focus:border-[#2E7D32] outline-none"
                  >
                     {categories.map(cat => (
                       <option key={cat} value={cat}>{cat}</option>
                     ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea 
                    value={currentNote.description}
                    onChange={(e) => setCurrentNote({...currentNote, description: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2E7D32]/20 focus:border-[#2E7D32] outline-none h-32 resize-none"
                    required
                  />
                </div>

                {/* File Update Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Update Attachment (Optional)</label>
                  <div className="relative border border-dashed border-gray-300 rounded-lg p-3 bg-gray-50 hover:bg-gray-100 transition-colors">
                    <input 
                      type="file" 
                      onChange={(e) => setEditFile(e.target.files[0])}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
                      <UploadCloud size={18} />
                      {editFile ? (
                        <span className="text-[#2E7D32] font-medium">{editFile.name}</span>
                      ) : (
                        <span>Click to upload new file</span>
                      )}
                    </div>
                  </div>
                  {currentNote.fileUrl && !editFile && (
                    <p className="text-xs text-gray-400 mt-1 pl-1">
                      Current file exists. Uploading new file will replace it.
                    </p>
                  )}
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button 
                    type="button" 
                    onClick={() => setIsEditOpen(false)}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="px-4 py-2 bg-[#2E7D32] text-white rounded-lg font-medium hover:bg-[#256628] transition-colors flex items-center gap-2"
                  >
                    <Save size={18} /> Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default MyNotes;