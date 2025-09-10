import React, { useState, useEffect } from 'react';
import ChapterLayout from '../../components/ChapterLayout';

// Demo component that shows lifecycle with useEffect
const LifecycleDemo: React.FC = () => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, `${timestamp}: ${message}`]);
  };

  // ComponentDidMount equivalent
  useEffect(() => {
    addLog('Component mounted (useEffect with empty deps)');
    
    // ComponentWillUnmount equivalent (cleanup)
    return () => {
      console.log('Component will unmount');
    };
  }, []);

  // ComponentDidUpdate equivalent (runs on every render except first)
  useEffect(() => {
    if (count > 0) { // Avoid logging on mount
      addLog(`Count updated to ${count} (useEffect watching count)`);
    }
  }, [count]);

  // Effect that runs on every render
  useEffect(() => {
    addLog('Component rendered (useEffect with no deps)');
  });

  if (!isVisible) return null;

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-4">
          🔄 Lifecycle Demo Component
        </h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-blue-800 mb-3">Controls:</h4>
            <div className="space-y-3">
              <button
                onClick={() => setCount(count + 1)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Increment Count ({count})
              </button>
              
              <button
                onClick={() => setCount(0)}
                className="w-full bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Reset Count
              </button>
              
              <button
                onClick={() => {
                  addLog('Component about to unmount');
                  setIsVisible(false);
                }}
                className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Unmount Component
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-blue-800 mb-3">Component State:</h4>
            <div className="bg-white border border-blue-300 rounded-lg p-4">
              <p className="text-blue-900">
                <strong>Count:</strong> {count}
              </p>
              <p className="text-blue-900">
                <strong>Mounted:</strong> Yes
              </p>
              <p className="text-blue-900">
                <strong>Total logs:</strong> {logs.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lifecycle Logs */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h4 className="font-medium text-gray-900 mb-3">📋 Lifecycle Logs:</h4>
        <div className="bg-white border rounded-lg p-4 h-64 overflow-y-auto">
          {logs.map((log, index) => (
            <div 
              key={index} 
              className="text-sm text-gray-600 py-1 border-b border-gray-100 last:border-b-0 font-mono"
            >
              {log}
            </div>
          ))}
          {logs.length === 0 && (
            <p className="text-gray-400 text-center">No logs yet...</p>
          )}
        </div>
        <button
          onClick={() => setLogs([])}
          className="mt-3 text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1 rounded transition-colors"
        >
          Clear Logs
        </button>
      </div>
    </div>
  );
};

const Chapter10: React.FC = () => {
  const [showDemo, setShowDemo] = useState(true);
  const [remountKey, setRemountKey] = useState(0);

  const remountComponent = () => {
    setRemountKey(prev => prev + 1);
  };

  return (
    <ChapterLayout
      chapterNumber={10}
      title="Component Lifecycle"
      description="Understanding component lifecycle with useEffect hook for mounting and unmounting"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Component Lifecycle</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Component lifecycle refers to the different phases a component goes through: 
            mounting (creation), updating (re-rendering), and unmounting (destruction).
          </p>
        </div>

        {/* Lifecycle Phases */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
            <div className="text-3xl mb-3">🌱</div>
            <h3 className="text-lg font-semibold text-green-900 mb-3">Mount</h3>
            <p className="text-green-700 text-sm mb-3">
              Component is created and inserted into the DOM
            </p>
            <code className="text-xs bg-green-200 px-2 py-1 rounded">
              useEffect(() ={'>'} {}, [])
            </code>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
            <div className="text-3xl mb-3">🔄</div>
            <h3 className="text-lg font-semibold text-blue-900 mb-3">Update</h3>
            <p className="text-blue-700 text-sm mb-3">
              Component re-renders when props or state change
            </p>
            <code className="text-xs bg-blue-200 px-2 py-1 rounded">
              useEffect(() ={'>'} {}, [deps])
            </code>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <div className="text-3xl mb-3">🗑️</div>
            <h3 className="text-lg font-semibold text-red-900 mb-3">Unmount</h3>
            <p className="text-red-700 text-sm mb-3">
              Component is removed from the DOM
            </p>
            <code className="text-xs bg-red-200 px-2 py-1 rounded">
              return () ={'>'} cleanup
            </code>
          </div>
        </div>

        {/* Demo Controls */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Demo Controls:</h3>
          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => setShowDemo(!showDemo)}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                showDemo 
                  ? 'bg-red-600 hover:bg-red-700 text-white' 
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              {showDemo ? 'Unmount Component' : 'Mount Component'}
            </button>
            
            <button
              onClick={remountComponent}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              Remount Component (Force Fresh Start)
            </button>
          </div>
        </div>

        {/* Lifecycle Demo Component */}
        {showDemo && (
          <LifecycleDemo key={remountKey} />
        )}

        {!showDemo && (
          <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
            <div className="text-4xl mb-4">💀</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Component Unmounted</h3>
            <p className="text-gray-600">The demo component has been removed from the DOM</p>
          </div>
        )}

        {/* Code Example */}
        <div className="bg-gray-900 text-green-400 rounded-lg p-6">
          <h4 className="text-white text-lg font-semibold mb-4">useEffect Lifecycle Examples:</h4>
          <pre className="text-sm overflow-x-auto">
            <code>{`const LifecycleDemo = () => {
  const [count, setCount] = useState(0);

  // Mount: Runs once when component mounts
  useEffect(() => {
    console.log('Component mounted!');
    
    // Unmount: Cleanup function runs when component unmounts
    return () => {
      console.log('Component will unmount!');
    };
  }, []); // Empty dependency array = mount only

  // Update: Runs when count changes
  useEffect(() => {
    console.log('Count updated to:', count);
  }, [count]); // Runs when count changes

  // Every render: Runs on every render
  useEffect(() => {
    console.log('Component rendered');
  }); // No dependency array = every render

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

        {/* Best Practices */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h4 className="font-semibold text-yellow-900 mb-4">💡 Lifecycle Best Practices:</h4>
          <ul className="space-y-3 text-yellow-800">
            <li className="flex items-start">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3"></span>
              <div>
                <strong>Clean up subscriptions:</strong> Always return cleanup functions for timers, 
                event listeners, or subscriptions to prevent memory leaks
              </div>
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3"></span>
              <div>
                <strong>Use dependency arrays correctly:</strong> Include all values from component 
                scope that are used inside useEffect
              </div>
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3"></span>
              <div>
                <strong>Separate concerns:</strong> Use multiple useEffect hooks for different 
                concerns rather than one large effect
              </div>
            </li>
          </ul>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter10;