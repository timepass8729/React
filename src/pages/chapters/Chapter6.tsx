import React, { Component, useState } from 'react';
import ChapterLayout from '../../components/ChapterLayout';

// Functional Component
const FunctionalComponent: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-blue-900 mb-4">🔷 Functional Component</h3>
      <p className="text-blue-800 mb-4">Count: {count}</p>
      <button
        onClick={() => setCount(count + 1)}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
      >
        Increment (Hooks)
      </button>
      <div className="mt-4 text-sm text-blue-700 bg-blue-100 rounded p-3">
        <strong>Modern approach:</strong> Uses hooks for state management. 
        Simpler syntax, easier to test, and preferred in modern React.
      </div>
    </div>
  );
};

// Class Component
class ClassComponent extends Component {
  state = { count: 0 };

  incrementCount = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-purple-900 mb-4">🔶 Class Component</h3>
        <p className="text-purple-800 mb-4">Count: {this.state.count}</p>
        <button
          onClick={this.incrementCount}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          Increment (setState)
        </button>
        <div className="mt-4 text-sm text-purple-700 bg-purple-100 rounded p-3">
          <strong>Legacy approach:</strong> Uses this.state and setState. 
          More verbose but still widely used in existing codebases.
        </div>
      </div>
    );
  }
}

const Chapter6: React.FC = () => {
  return (
    <ChapterLayout
      chapterNumber={6}
      title="React Components (Functional + Class)"
      description="Compare functional components with hooks vs class components"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Two Ways to Create Components</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            React supports both functional and class components. Modern React development 
            favors functional components with hooks, but understanding both is important.
          </p>
        </div>

        {/* Component Examples */}
        <div className="grid md:grid-cols-2 gap-6">
          <FunctionalComponent />
          <ClassComponent />
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full bg-white border border-gray-200 rounded-lg">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 border-b">
                  Aspect
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-blue-600 border-b">
                  Functional Components
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-purple-600 border-b">
                  Class Components
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white">
                <td className="px-6 py-4 text-sm font-medium text-gray-900 border-b">Syntax</td>
                <td className="px-6 py-4 text-sm text-gray-700 border-b">Simple function syntax</td>
                <td className="px-6 py-4 text-sm text-gray-700 border-b">ES6 class syntax</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900 border-b">State</td>
                <td className="px-6 py-4 text-sm text-gray-700 border-b">useState hook</td>
                <td className="px-6 py-4 text-sm text-gray-700 border-b">this.state and setState</td>
              </tr>
              <tr className="bg-white">
                <td className="px-6 py-4 text-sm font-medium text-gray-900 border-b">Lifecycle</td>
                <td className="px-6 py-4 text-sm text-gray-700 border-b">useEffect hook</td>
                <td className="px-6 py-4 text-sm text-gray-700 border-b">Lifecycle methods</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900 border-b">Performance</td>
                <td className="px-6 py-4 text-sm text-gray-700 border-b">Generally better</td>
                <td className="px-6 py-4 text-sm text-gray-700 border-b">Slightly more overhead</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Code Examples */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-900 text-green-400 rounded-lg p-4">
            <h4 className="text-white text-sm font-semibold mb-3">Functional Component:</h4>
            <pre className="text-xs overflow-x-auto">
              <code>{`const MyComponent = () => {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
};`}</code>
            </pre>
          </div>
          
          <div className="bg-gray-900 text-green-400 rounded-lg p-4">
            <h4 className="text-white text-sm font-semibold mb-3">Class Component:</h4>
            <pre className="text-xs overflow-x-auto">
              <code>{`class MyComponent extends Component {
  state = { count: 0 };
  
  incrementCount = () => {
    this.setState({ count: this.state.count + 1 });
  };
  
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.incrementCount}>
          Increment
        </button>
      </div>
    );
  }
}`}</code>
            </pre>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter6;