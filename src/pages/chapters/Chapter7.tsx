import React, { useState } from 'react';
import ChapterLayout from '../../components/ChapterLayout';

// Child component that receives props
const Greeting: React.FC<{ name: string; age: number; color: string }> = ({ name, age, color }) => {
  return (
    <div className="p-4 rounded-lg border-2 border-dashed" style={{ borderColor: color }}>
      <h3 className="text-lg font-semibold" style={{ color }}>
        Hello, {name}! 👋
      </h3>
      <p className="text-gray-600 mt-2">
        You are {age} years old and your favorite color is {color}.
      </p>
    </div>
  );
};

// Counter component that manages state
const Counter: React.FC = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-blue-900 mb-4">Counter with State</h3>
      
      <div className="text-center">
        <div className="text-4xl font-bold text-blue-600 mb-4">{count}</div>
        
        <div className="flex items-center justify-center gap-2 mb-4">
          <label className="text-blue-800 font-medium">Step:</label>
          <select 
            value={step} 
            onChange={(e) => setStep(Number(e.target.value))}
            className="border border-blue-300 rounded px-2 py-1"
          >
            <option value={1}>1</option>
            <option value={5}>5</option>
            <option value={10}>10</option>
          </select>
        </div>
        
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => setCount(count - step)}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            - {step}
          </button>
          <button
            onClick={() => setCount(0)}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Reset
          </button>
          <button
            onClick={() => setCount(count + step)}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            + {step}
          </button>
        </div>
      </div>
    </div>
  );
};

const Chapter7: React.FC = () => {
  const [userName, setUserName] = useState('Alex');
  const [userAge, setUserAge] = useState(25);
  const [favoriteColor, setFavoriteColor] = useState('#3B82F6');

  return (
    <ChapterLayout
      chapterNumber={7}
      title="React State and Props"
      description="Understanding state management and prop passing in React components"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">State vs Props</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-left">
              <h3 className="text-lg font-semibold text-green-900 mb-3">📊 State</h3>
              <p className="text-green-800 text-sm mb-3">
                Internal data that a component manages and can change over time.
              </p>
              <ul className="text-green-700 text-xs space-y-1">
                <li>• Managed within the component</li>
                <li>• Can be modified using setState or hooks</li>
                <li>• Triggers re-render when changed</li>
                <li>• Private to the component</li>
              </ul>
            </div>
            
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 text-left">
              <h3 className="text-lg font-semibold text-orange-900 mb-3">⚡ Props</h3>
              <p className="text-orange-800 text-sm mb-3">
                Data passed from parent to child components, read-only.
              </p>
              <ul className="text-orange-700 text-xs space-y-1">
                <li>• Passed from parent component</li>
                <li>• Read-only (immutable)</li>
                <li>• Used for component communication</li>
                <li>• Can include functions, objects, primitives</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Counter Demo */}
        <Counter />

        {/* Props Demo */}
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-orange-900 mb-6">Greeting Component with Props</h3>
          
          {/* Controls */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-orange-800 font-medium mb-2">Name:</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full border border-orange-300 rounded px-3 py-2"
                placeholder="Enter name"
              />
            </div>
            <div>
              <label className="block text-orange-800 font-medium mb-2">Age:</label>
              <input
                type="number"
                value={userAge}
                onChange={(e) => setUserAge(Number(e.target.value))}
                className="w-full border border-orange-300 rounded px-3 py-2"
                min="1"
                max="100"
              />
            </div>
            <div>
              <label className="block text-orange-800 font-medium mb-2">Favorite Color:</label>
              <input
                type="color"
                value={favoriteColor}
                onChange={(e) => setFavoriteColor(e.target.value)}
                className="w-full h-10 border border-orange-300 rounded"
              />
            </div>
          </div>
          
          {/* Greeting Component */}
          <Greeting name={userName} age={userAge} color={favoriteColor} />
        </div>

        {/* Code Examples */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-900 text-green-400 rounded-lg p-4">
            <h4 className="text-white text-sm font-semibold mb-3">State Example:</h4>
            <pre className="text-xs overflow-x-auto">
              <code>{`const Counter = () => {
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
            <h4 className="text-white text-sm font-semibold mb-3">Props Example:</h4>
            <pre className="text-xs overflow-x-auto">
              <code>{`const Greeting = ({ name, age }) => {
  return (
    <div>
      <h3>Hello, {name}!</h3>
      <p>You are {age} years old.</p>
    </div>
  );
};

// Usage:
<Greeting name="Alex" age={25} />`}</code>
            </pre>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter7;