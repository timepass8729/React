import React from 'react';
import ChapterLayout from '../../components/ChapterLayout';

const Chapter4: React.FC = () => {
  const comparisonData = [
    {
      feature: 'Learning Curve',
      react: 'Moderate - JSX and component concepts',
      angular: 'Steep - TypeScript, decorators, complex architecture'
    },
    {
      feature: 'Architecture',
      react: 'Library - Component-based, flexible',
      angular: 'Full Framework - Opinionated, structured'
    },
    {
      feature: 'Performance',
      react: 'Virtual DOM, efficient diffing',
      angular: 'Real DOM, change detection'
    },
    {
      feature: 'Bundle Size',
      react: 'Smaller (~42KB)',
      angular: 'Larger (~130KB)'
    },
    {
      feature: 'State Management',
      react: 'Built-in hooks + external (Redux, Zustand)',
      angular: 'Built-in services + RxJS, NgRx'
    },
    {
      feature: 'Community',
      react: 'Huge, active ecosystem',
      angular: 'Large, enterprise-focused'
    },
    {
      feature: 'Mobile Development',
      react: 'React Native',
      angular: 'Ionic, NativeScript'
    },
    {
      feature: 'Backed By',
      react: 'Meta (Facebook)',
      angular: 'Google'
    }
  ];

  return (
    <ChapterLayout
      chapterNumber={4}
      title="Comparison: React vs Angular"
      description="Understanding the differences between React and Angular frameworks"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">React vs Angular</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Both React and Angular are popular choices for building modern web applications. 
            Here's a comprehensive comparison to help you understand their differences.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full bg-white border border-gray-200 rounded-lg">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 border-b">
                  Feature
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-blue-600 border-b">
                  React
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-red-600 border-b">
                  Angular
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((item, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 border-b">
                    {item.feature}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 border-b">
                    {item.react}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 border-b">
                    {item.angular}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-blue-900 mb-4">✅ Choose React When</h3>
            <ul className="space-y-2 text-blue-800">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></span>
                You want flexibility and minimal opinionated structure
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></span>
                Building single-page applications or UI libraries
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></span>
                You prefer a gentle learning curve
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></span>
                Mobile development with React Native is important
              </li>
            </ul>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-red-900 mb-4">✅ Choose Angular When</h3>
            <ul className="space-y-2 text-red-800">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></span>
                Building large-scale enterprise applications
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></span>
                You prefer opinionated, structured architecture
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></span>
                TypeScript is a must-have from the start
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></span>
                You need comprehensive built-in solutions
              </li>
            </ul>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter4;