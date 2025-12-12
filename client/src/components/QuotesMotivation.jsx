import React from 'react';
import { BookOpen, Share2, Lightbulb, Brain, GraduationCap, Heart, Star } from 'lucide-react';
import { Link } from 'react-router';
const QuotesMotivation = () => {
  const quotes = [
    {
      category: 'Islamic Wisdom',
      bgColor: 'bg-gradient-to-br from-emerald-50 to-green-50',
      borderColor: 'border-emerald-200',
      iconColor: 'text-emerald-600',
      icon: <Heart className="w-5 h-5" />,
      quotes: [
        {
          text: "Seek knowledge from the cradle to the grave.",
          author: "Prophet Muhammad (PBUH)",
          note: "Knowledge has no age limit - start learning today"
        },
        {
          text: "The ink of the scholar is more sacred than the blood of the martyr.",
          author: "Prophet Muhammad (PBUH)",
          note: "Your pen can change the world"
        },
        {
          text: "Allah will elevate those who have believed among you and those who were given knowledge, by degrees.",
          author: "Quran 58:11",
          note: "Knowledge brings elevation"
        }
      ]
    },
    {
      category: 'Great Thinkers',
      bgColor: 'bg-gradient-to-br from-blue-50 to-indigo-50',
      borderColor: 'border-blue-200',
      iconColor: 'text-blue-600',
      icon: <Brain className="w-5 h-5" />,
      quotes: [
        {
          text: "Education is the most powerful weapon which you can use to change the world.",
          author: "Nelson Mandela",
          note: "Your notes today can change tomorrow"
        },
        {
          text: "The only true wisdom is in knowing you know nothing.",
          author: "Socrates",
          note: "Stay humble, keep learning"
        },
        {
          text: "Live as if you were to die tomorrow. Learn as if you were to live forever.",
          author: "Mahatma Gandhi",
          note: "Make every note count"
        }
      ]
    },
    {
      category: 'Modern Leaders',
      bgColor: 'bg-gradient-to-br from-amber-50 to-orange-50',
      borderColor: 'border-amber-200',
      iconColor: 'text-amber-600',
      icon: <Star className="w-5 h-5" />,
      quotes: [
        {
          text: "If you want to lift yourself up, lift up someone else.",
          author: "Booker T. Washington",
          note: "Share your knowledge to grow"
        },
        {
          text: "I have not failed. I've just found 10,000 ways that won't work.",
          author: "Thomas Edison",
          note: "Every failed note leads to success"
        },
        {
          text: "Don't watch the clock; do what it does. Keep going.",
          author: "Sam Levenson",
          note: "Consistency in noting brings results"
        }
      ]
    },
    {
      category: 'Knowledge & Learning',
      bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50',
      borderColor: 'border-purple-200',
      iconColor: 'text-purple-600',
      icon: <GraduationCap className="w-5 h-5" />,
      quotes: [
        {
          text: "The beautiful thing about learning is that no one can take it away from you.",
          author: "B.B. King",
          note: "Your notes are your forever wealth"
        },
        {
          text: "Tell me and I forget. Teach me and I remember. Involve me and I learn.",
          author: "Benjamin Franklin",
          note: "Engage with your notes actively"
        },
        {
          text: "The capacity to learn is a gift; the ability to learn is a skill; the willingness to learn is a choice.",
          author: "Brian Herbert",
          note: "Choose to learn every day"
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full mb-6">
            <Lightbulb className="w-5 h-5 text-green-600" />
            <span className="text-green-700 font-semibold">Words of Wisdom</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Fuel Your <span className="text-green-600">Learning Journey</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            Great minds have shared timeless wisdom. Let these quotes inspire you to 
            document your thoughts, share knowledge, and grow together with NoteWood.
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-6 text-gray-500">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-green-500" />
              <span>Read • Learn • Grow</span>
            </div>
            <div className="hidden md:block w-1 h-6 bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <Share2 className="w-5 h-5 text-green-500" />
              <span>Share Knowledge • Inspire Others</span>
            </div>
          </div>
        </div>

        {/* Quote Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
          {quotes.map((category, categoryIndex) => (
            <div 
              key={categoryIndex}
              className={`${category.bgColor} rounded-2xl ${category.borderColor} border-2 p-8 shadow-lg hover:shadow-xl transition-shadow duration-300`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-3 ${category.iconColor} bg-white rounded-xl shadow-sm`}>
                  {category.icon}
                </div>
                <h2 className="text-2xl font-bold text-gray-800">{category.category}</h2>
              </div>
              
              <div className="space-y-8">
                {category.quotes.map((quote, quoteIndex) => (
                  <div 
                    key={quoteIndex}
                    className="relative pl-8 before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-green-300 before:to-emerald-400 before:rounded-full"
                  >
                    <blockquote className="mb-4">
                      <p className="text-xl text-gray-800 font-medium leading-relaxed">
                        "{quote.text}"
                      </p>
                    </blockquote>
                    
                    <div className="mb-3">
                      <p className="text-lg font-semibold text-gray-700">
                        — {quote.author}
                      </p>
                    </div>
                    
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 rounded-lg backdrop-blur-sm">
                      <Lightbulb className="w-4 h-4 text-amber-500" />
                      <span className="text-sm font-medium text-gray-600">{quote.note}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Section */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-12 text-center shadow-2xl shadow-green-900/30">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Your Notes Can Inspire Others
            </h2>
            
            <p className="text-green-100 text-xl mb-8 leading-relaxed">
              Every note you take, every idea you document, has the potential to 
              not only help you grow but also inspire fellow learners on their journey.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/add-note">
              <button className="group px-8 py-4 bg-white text-green-700 rounded-xl font-bold text-lg hover:bg-gray-50 hover:scale-105 transition-transform duration-300 flex items-center gap-3">
                <BookOpen className="w-5 h-5" />
                <span>Start Writing Today</span>
              </button>
              </Link>
              
              <Link to="/add-note">
              <button className="px-8 py-4 bg-transparent border-2 border-white/30 text-white rounded-xl font-bold hover:bg-white/10 hover:border-white/50 transition-all duration-300">
                Share Your Notes
              </button>
              </Link>
            </div>
            
            <div className="mt-10 pt-8 border-t border-white/20">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">1</div>
                  <h3 className="text-green-100 font-semibold mb-2">Write Your Thoughts</h3>
                  <p className="text-green-100/80 text-sm">Document what you learn</p>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">2</div>
                  <h3 className="text-green-100 font-semibold mb-2">Organize Wisely</h3>
                  <p className="text-green-100/80 text-sm">Categorize for easy recall</p>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">3</div>
                  <h3 className="text-green-100 font-semibold mb-2">Share & Grow</h3>
                  <p className="text-green-100/80 text-sm">Inspire fellow learners</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Final Motivation Section */}
        <div className="mt-16 text-center">
          <div className="inline-block p-6 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl border-2 border-amber-200 shadow-lg">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <Brain className="w-12 h-12 text-green-600" />
              </div>
              
              <div className="text-left max-w-2xl">
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  Knowledge Shared is Knowledge Multiplied
                </h3>
                <p className="text-gray-600 text-lg">
                  When you write down what you learn and share it with others, 
                  you're not just helping yourself remember — you're contributing 
                  to a community of learners. Your notes could be the spark that 
                  helps someone else understand a difficult concept.
                </p>
              </div>
            </div>
          </div>
          
         
        </div>
      </div>
    </div>
  );
};

export default QuotesMotivation;