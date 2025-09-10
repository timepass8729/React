import React, { useState } from 'react';
import ChapterLayout from '../../components/ChapterLayout';
import { Heart } from 'lucide-react';

const Chapter5: React.FC = () => {
  const [clickCount, setClickCount] = useState(0);

  return (
    <ChapterLayout
      chapterNumber={5}
      title="React.js (Hello World)"
      description="Your first React component - the classic Hello World example"
    >
      <div className="text-center space-y-8">
        {/* Main Hello World */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl p-12">
          <h1 className="text-5xl font-bold mb-4">Hello React! 👋</h1>
          <p className="text-xl opacity-90">Welcome to your React journey!</p>
        </div>

        {/* Interactive Element */}
        <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Interactive Hello World</h2>
          <button
            onClick={() => setClickCount(prev => prev + 1)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg transition-colors duration-200 flex items-center justify-center mx-auto"
          >
            <Heart className="w-5 h-5 mr-2" />
            Say Hello ({clickCount})
          </button>
          
          {clickCount > 0 && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 font-medium">
                Hello React! You've clicked {clickCount} time{clickCount !== 1 ? 's' : ''}! 🎉
              </p>
            </div>
          )}
        </div>

        {/* Code Example */}
        <div className="bg-gray-900 text-green-400 rounded-lg p-6 text-left">
          <h3 className="text-white text-lg font-semibold mb-4">JSX Code Example:</h3>
          <pre className="text-sm overflow-x-auto">
            <code>{`function HelloWorld() {
  const [clickCount, setClickCount] = useState(0);
  
  return (
    <div>
      <h1>Hello React! 👋</h1>
      <button onClick={() => setClickCount(prev => prev + 1)}>
        Say Hello ({clickCount})
      </button>
    </div>
  );
}`}</code>
          </pre>
        </div>

        {/* Key Concepts */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-left">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">🧩 JSX</h3>
            <p className="text-blue-800 text-sm">
              JSX allows you to write HTML-like syntax directly in JavaScript. 
              It makes React components more readable and expressive.
            </p>
          </div>
          
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 text-left">
            <h3 className="text-lg font-semibold text-purple-900 mb-3">⚡ State</h3>
            <p className="text-purple-800 text-sm">
              useState hook manages component state. When state changes, 
              React automatically re-renders the component with new data.
            </p>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter5;