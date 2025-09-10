import React, { useState } from 'react';
import ChapterLayout from '../../components/ChapterLayout';
import { Plus, Minus, RotateCcw, Target } from 'lucide-react';

const Chapter17: React.FC = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [target, setTarget] = useState(10);
  const [history, setHistory] = useState<Array<{action: string, value: number, timestamp: string}>>([]);

  const addToHistory = (action: string, value: number) => {
    const entry = {
      action,
      value,
      timestamp: new Date().toLocaleTimeString()
    };
    setHistory(prev => [entry, ...prev.slice(0, 9)]); // Keep last 10 entries
  };

  const increment = () => {
    setCount(prev => {
      const newValue = prev + step;
      addToHistory(`+${step}`, newValue);
      return newValue;
    });
  };

  const decrement = () => {
    setCount(prev => {
      const newValue = prev - step;
      addToHistory(`-${step}`, newValue);
      return newValue;
    });
  };

  const reset = () => {
    setCount(0);
    addToHistory('Reset', 0);
  };

  const setToTarget = () => {
    setCount(target);
    addToHistory(`Set to ${target}`, target);
  };

  const getCountColor = () => {
    if (count < 0) return 'text-red-600';
    if (count === 0) return 'text-gray-600';
    if (count === target) return 'text-green-600';
    if (count > target) return 'text-orange-600';
    return 'text-blue-600';
  };

  const getCountBackground = () => {
    if (count < 0) return 'bg-red-50 border-red-200';
    if (count === 0) return 'bg-gray-50 border-gray-200';
    if (count === target) return 'bg-green-50 border-green-200';
    if (count > target) return 'bg-orange-50 border-orange-200';
    return 'bg-blue-50 border-blue-200';
  };

  return (
    <ChapterLayout
      chapterNumber={17}
      title="React Hooks (useState)"
      description="Master the useState hook with an interactive counter featuring multiple controls"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">useState Hook Deep Dive</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            The useState hook is fundamental to React functional components. 
            It allows you to add state to your components and manage data that changes over time.
          </p>
        </div>

        {/* Main Counter Display */}
        <div className={`rounded-2xl p-12 text-center border-2 transition-all duration-300 ${getCountBackground()}`}>
          <div className={`text-8xl font-bold mb-6 transition-colors duration-300 ${getCountColor()}`}>
            {count}
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="bg-white rounded-lg p-3 border">
              <div className="font-semibold text-gray-900">Current</div>
              <div className="text-2xl font-bold text-blue-600">{count}</div>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <div className="font-semibold text-gray-900">Target</div>
              <div className="text-2xl font-bold text-green-600">{target}</div>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <div className="font-semibold text-gray-900">Difference</div>
              <div className={`text-2xl font-bold ${count === target ? 'text-green-600' : 'text-orange-600'}`}>
                {Math.abs(count - target)}
              </div>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <div className="font-semibold text-gray-900">Step Size</div>
              <div className="text-2xl font-bold text-purple-600">{step}</div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Counter Controls</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Primary Controls */}
            <div>
              <h4 className="font-medium text-gray-800 mb-4">Primary Actions</h4>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={decrement}
                  className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  <Minus className="w-5 h-5" />
                  <span>-{step}</span>
                </button>
                
                <button
                  onClick={reset}
                  className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>Reset</span>
                </button>
                
                <button
                  onClick={increment}
                  className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  <Plus className="w-5 h-5" />
                  <span>+{step}</span>
                </button>
                
                <button
                  onClick={setToTarget}
                  className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  <Target className="w-5 h-5" />
                  <span>Set to {target}</span>
                </button>
              </div>
            </div>

            {/* Settings */}
            <div>
              <h4 className="font-medium text-gray-800 mb-4">Settings</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Step Size: {step}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={step}
                    onChange={(e) => setStep(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>1</span>
                    <span>10</span>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Target Value
                  </label>
                  <input
                    type="number"
                    value={target}
                    onChange={(e) => setTarget(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
            {[-100, -50, -10, -5, 5, 10, 50, 100].map(value => (
              <button
                key={value}
                onClick={() => {
                  setCount(prev => {
                    const newValue = prev + value;
                    addToHistory(`${value > 0 ? '+' : ''}${value}`, newValue);
                    return newValue;
                  });
                }}
                className={`px-3 py-2 rounded-lg font-medium transition-colors ${
                  value < 0 
                    ? 'bg-red-100 hover:bg-red-200 text-red-800'
                    : 'bg-green-100 hover:bg-green-200 text-green-800'
                }`}
              >
                {value > 0 ? '+' : ''}{value}
              </button>
            ))}
          </div>
        </div>

        {/* History */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Action History</h3>
          
          {history.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No actions yet. Try clicking some buttons!</p>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {history.map((entry, index) => (
                <div 
                  key={index}
                  className="flex justify-between items-center p-3 bg-white rounded-lg border text-sm"
                >
                  <div className="flex items-center space-x-3">
                    <span className="font-mono bg-gray-100 px-2 py-1 rounded text-xs">
                      {entry.timestamp}
                    </span>
                    <span className="font-medium">{entry.action}</span>
                  </div>
                  <div className="font-bold text-blue-600">
                    → {entry.value}
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {history.length > 0 && (
            <button
              onClick={() => setHistory([])}
              className="mt-4 text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1 rounded transition-colors"
            >
              Clear History
            </button>
          )}
        </div>

        {/* Code Examples */}
        <div className="bg-gray-900 text-green-400 rounded-lg p-6">
          <h4 className="text-white text-lg font-semibold mb-4">useState Examples:</h4>
          <pre className="text-sm overflow-x-auto">
            <code>{`// Basic useState
import { useState } from 'react';

const Counter = () => {
  // State declaration: [currentValue, setterFunction] = useState(initialValue)
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  // Update state with new value
  const increment = () => {
    setCount(count + step);
  };

  // Update state with function (recommended for calculated updates)
  const decrement = () => {
    setCount(prev => prev - step);
  };

  // Multiple state updates
  const reset = () => {
    setCount(0);
    setStep(1);
  };

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={increment}>+{step}</button>
      <button onClick={decrement}>-{step}</button>
      <button onClick={reset}>Reset</button>
      
      <input
        value={step}
        onChange={(e) => setStep(Number(e.target.value))}
      />
    </div>
  );
};

// Complex state with objects
const [user, setUser] = useState({ name: '', age: 0 });

// Update object state (must spread existing properties)
const updateName = (newName) => {
  setUser(prev => ({ ...prev, name: newName }));
};

// Array state
const [items, setItems] = useState([]);

// Add to array
const addItem = (item) => {
  setItems(prev => [...prev, item]);
};

// Remove from array
const removeItem = (id) => {
  setItems(prev => prev.filter(item => item.id !== id));
};`}</code>
          </pre>
        </div>

        {/* useState Best Practices */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 mb-4">✅ useState Best Practices</h4>
            <ul className="space-y-2 text-green-800 text-sm">
              <li>• Use functional updates when new state depends on previous state</li>
              <li>• Initialize state with the correct data type</li>
              <li>• Split related state into multiple useState calls</li>
              <li>• Use descriptive names for state variables</li>
              <li>• Keep state minimal and derive computed values</li>
              <li>• Don't mutate objects/arrays directly</li>
            </ul>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h4 className="font-semibold text-red-900 mb-4">❌ Common Mistakes</h4>
            <ul className="space-y-2 text-red-800 text-sm">
              <li>• Mutating state directly: <code className="bg-red-200 px-1 rounded">state.push(item)</code></li>
              <li>• Using stale state in updates: <code className="bg-red-200 px-1 rounded">setCount(count + 1)</code></li>
              <li>• Calling setState in render without conditions</li>
              <li>• Forgetting that setState is asynchronous</li>
              <li>• Using objects as dependencies without proper comparison</li>
              <li>• Not handling the case when state might be undefined</li>
            </ul>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter17;