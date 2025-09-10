import React from 'react';
import ChapterLayout from '../../components/ChapterLayout';

const Chapter1: React.FC = () => {
  return (
    <ChapterLayout
      chapterNumber={1}
      title="React Overview / Prerequisites"
      description="Welcome to React with an introduction to the library and its ecosystem"
    >
      <div className="text-center space-y-8">
        {/* React Logo */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full flex items-center justify-center animate-spin-slow">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-blue-600">⚛️</span>
              </div>
            </div>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Welcome to React! 🚀
          </h2>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              React is a JavaScript library for building user interfaces. 
              It's component-based, declarative, and makes it easy to create 
              interactive UIs for web applications.
            </p>
          </div>

          {/* Prerequisites */}
          <div className="text-left bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-900">Prerequisites:</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                HTML, CSS, and JavaScript fundamentals
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                ES6+ features (arrow functions, destructuring, modules)
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Basic understanding of DOM manipulation
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Familiarity with npm and modern JavaScript tools
              </li>
            </ul>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter1;