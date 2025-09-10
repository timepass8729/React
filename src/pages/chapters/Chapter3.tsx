import React from 'react';
import ChapterLayout from '../../components/ChapterLayout';
import { CheckCircle, Rocket, Code } from 'lucide-react';

const Chapter3: React.FC = () => {
  const setupSteps = [
    'Node.js and npm installed ✓',
    'React development environment ready ✓',
    'Vite build tool configured ✓',
    'Hot reload enabled ✓',
    'TypeScript support active ✓'
  ];

  return (
    <ChapterLayout
      chapterNumber={3}
      title="React Installation and Setup"
      description="Confirm your React development environment is properly configured"
    >
      <div className="text-center space-y-8">
        {/* Success Icon */}
        <div className="flex justify-center">
          <div className="bg-green-100 rounded-full p-8">
            <Rocket className="w-16 h-16 text-green-600" />
          </div>
        </div>

        {/* Main Message */}
        <div>
          <h2 className="text-3xl font-bold text-green-600 mb-4">
            You're already running React! 🚀
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your React development environment is set up and ready to go. 
            This playground is built with modern React tools and best practices.
          </p>
        </div>

        {/* Setup Checklist */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-8 max-w-md mx-auto">
          <h3 className="text-xl font-semibold text-green-900 mb-6 flex items-center justify-center">
            <CheckCircle className="w-6 h-6 mr-2" />
            Setup Complete
          </h3>
          <ul className="space-y-3 text-left">
            {setupSteps.map((step, index) => (
              <li key={index} className="flex items-center text-green-700">
                <CheckCircle className="w-5 h-5 mr-3 text-green-500" />
                {step}
              </li>
            ))}
          </ul>
        </div>

        {/* Development Tools */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <Code className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <h4 className="font-semibold text-blue-900 mb-2">Vite</h4>
            <p className="text-blue-700 text-sm">Lightning-fast build tool with instant HMR</p>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
            <Code className="w-8 h-8 text-purple-600 mx-auto mb-3" />
            <h4 className="font-semibold text-purple-900 mb-2">TypeScript</h4>
            <p className="text-purple-700 text-sm">Type safety and better developer experience</p>
          </div>
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
            <Code className="w-8 h-8 text-indigo-600 mx-auto mb-3" />
            <h4 className="font-semibold text-indigo-900 mb-2">Tailwind CSS</h4>
            <p className="text-indigo-700 text-sm">Utility-first CSS framework for styling</p>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-gray-50 rounded-lg p-6 max-w-2xl mx-auto">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Ready to Learn!</h3>
          <p className="text-gray-600">
            Your environment is configured perfectly. Continue to the next chapters 
            to start building React components and exploring the ecosystem.
          </p>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter3;