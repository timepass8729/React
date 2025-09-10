import React from 'react';
import ChapterLayout from '../../components/ChapterLayout';

const Chapter2: React.FC = () => {
  const reactFeatures = [
    {
      version: 'React 16',
      features: ['Hooks', 'Fragments', 'Error Boundaries', 'Portals']
    },
    {
      version: 'React 17',
      features: ['New JSX Transform', 'Event Delegation Changes', 'No New Features']
    },
    {
      version: 'React 18',
      features: ['Concurrent Features', 'Suspense', 'Automatic Batching', 'useId Hook']
    }
  ];

  return (
    <ChapterLayout
      chapterNumber={2}
      title="React Versions and Features"
      description="Explore React version history and current version information"
    >
      <div className="space-y-8">
        {/* Current Version */}
        <div className="text-center">
          <div className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-2xl font-bold mb-4">
            React Version: {React.version}
          </div>
          <p className="text-gray-600">You're running the latest version of React!</p>
        </div>

        {/* Version History */}
        <div>
          <h3 className="text-2xl font-semibold mb-6 text-gray-900">Major React Versions & Features</h3>
          <div className="grid gap-6 md:grid-cols-3">
            {reactFeatures.map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
                <h4 className="text-xl font-bold text-blue-900 mb-4">{item.version}</h4>
                <ul className="space-y-2">
                  {item.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center text-gray-700">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* React 18 Highlights */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-green-900 mb-4">🎉 React 18 Key Benefits</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-green-800 mb-2">Concurrent Features</h4>
              <p className="text-green-700 text-sm">Better user experience with non-blocking rendering</p>
            </div>
            <div>
              <h4 className="font-semibold text-green-800 mb-2">Automatic Batching</h4>
              <p className="text-green-700 text-sm">Improved performance with batched state updates</p>
            </div>
            <div>
              <h4 className="font-semibold text-green-800 mb-2">Suspense Improvements</h4>
              <p className="text-green-700 text-sm">Better handling of async components and data fetching</p>
            </div>
            <div>
              <h4 className="font-semibold text-green-800 mb-2">New Hooks</h4>
              <p className="text-green-700 text-sm">useId, useTransition, useDeferredValue, and more</p>
            </div>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter2;