import React, { useState, useEffect } from 'react';
import ChapterLayout from '../../components/ChapterLayout';

// Child component that receives and uses props
const DynamicGreeting: React.FC<{ 
  name: string; 
  message: string; 
  theme: string;
  onNameClick: () => void;
}> = ({ name, message, theme, onNameClick }) => {
  return (
    <div 
      className={`p-6 rounded-lg border-2 transition-all duration-300 ${
        theme === 'light' 
          ? 'bg-white border-blue-200 text-gray-900' 
          : 'bg-gray-800 border-gray-600 text-white'
      }`}
    >
      <h3 className="text-xl font-bold mb-2">
        {message},{' '}
        <button 
          onClick={onNameClick}
          className={`underline hover:no-underline transition-all ${
            theme === 'light' ? 'text-blue-600 hover:text-blue-800' : 'text-blue-400 hover:text-blue-300'
          }`}
        >
          {name || 'Anonymous'}
        </button>! 👋
      </h3>
      <div className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-gray-300'}`}>
        <p>Theme: {theme}</p>
        <p>Name length: {name.length} characters</p>
        <p>Click your name for a surprise! ✨</p>
      </div>
    </div>
  );
};

const Chapter8: React.FC = () => {
  const [inputName, setInputName] = useState('React Learner');
  const [customMessage, setCustomMessage] = useState('Hello');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [clickCount, setClickCount] = useState(0);
  const [lastUpdate, setLastUpdate] = useState<string>('');

  // Update timestamp whenever props change
  useEffect(() => {
    setLastUpdate(new Date().toLocaleTimeString());
  }, [inputName, customMessage, theme]);

  const handleNameClick = () => {
    setClickCount(prev => prev + 1);
    const messages = ['Great job!', 'Keep learning!', 'You\'re awesome!', 'React is fun!'];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    setCustomMessage(randomMessage);
  };

  const presetNames = ['Alice', 'Bob', 'Charlie', 'Diana', 'Emma'];
  const presetMessages = ['Hello', 'Hi there', 'Welcome', 'Greetings', 'Hey'];

  return (
    <ChapterLayout
      chapterNumber={8}
      title="React State + Props with Hooks"
      description="Real-time interaction between state updates and prop changes using hooks"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Interactive State & Props Demo</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Watch how state changes in the parent component immediately update props 
            in the child component. This demonstrates React's reactive data flow.
          </p>
        </div>

        {/* Controls */}
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">🎛️ Parent Component Controls</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Name Input */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Name (Real-time update):
              </label>
              <input
                type="text"
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your name..."
              />
              <div className="mt-2 flex flex-wrap gap-1">
                {presetNames.map(name => (
                  <button
                    key={name}
                    onClick={() => setInputName(name)}
                    className="text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 px-2 py-1 rounded transition-colors"
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>

            {/* Message Input */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Greeting Message:
              </label>
              <input
                type="text"
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter greeting..."
              />
              <div className="mt-2 flex flex-wrap gap-1">
                {presetMessages.map(message => (
                  <button
                    key={message}
                    onClick={() => setCustomMessage(message)}
                    className="text-xs bg-green-100 hover:bg-green-200 text-green-700 px-2 py-1 rounded transition-colors"
                  >
                    {message}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme Toggle */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Theme:
              </label>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setTheme('light')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    theme === 'light' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  ☀️ Light
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    theme === 'dark' 
                      ? 'bg-gray-800 text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  🌙 Dark
                </button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-white rounded-lg p-3 border">
              <div className="text-2xl font-bold text-blue-600">{inputName.length}</div>
              <div className="text-xs text-gray-600">Name Length</div>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <div className="text-2xl font-bold text-green-600">{clickCount}</div>
              <div className="text-xs text-gray-600">Name Clicks</div>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <div className="text-2xl font-bold text-purple-600">{customMessage.length}</div>
              <div className="text-xs text-gray-600">Message Length</div>
            </div>
            <div className="bg-white rounded-lg p-3 border">
              <div className="text-2xl font-bold text-orange-600">{lastUpdate}</div>
              <div className="text-xs text-gray-600">Last Update</div>
            </div>
          </div>
        </div>

        {/* Child Component Display */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            👶 Child Component (Receives Props)
          </h3>
          <DynamicGreeting 
            name={inputName}
            message={customMessage}
            theme={theme}
            onNameClick={handleNameClick}
          />
        </div>

        {/* Code Example */}
        <div className="bg-gray-900 text-green-400 rounded-lg p-6">
          <h4 className="text-white text-lg font-semibold mb-4">React Code Example:</h4>
          <pre className="text-sm overflow-x-auto">
            <code>{`const Parent = () => {
  const [inputName, setInputName] = useState('React Learner');
  const [message, setMessage] = useState('Hello');
  const [theme, setTheme] = useState('light');

  return (
    <div>
      <input 
        value={inputName}
        onChange={(e) => setInputName(e.target.value)} // Real-time state update
      />
      
      <DynamicGreeting 
        name={inputName}        // Props automatically update
        message={message}       // when state changes
        theme={theme}
        onNameClick={handleNameClick}
      />
    </div>
  );
};

const DynamicGreeting = ({ name, message, theme, onNameClick }) => {
  return (
    <div className={\`theme-\${theme}\`}>
      <h3>{message}, {name}!</h3>
      <button onClick={onNameClick}>Click me!</button>
    </div>
  );
};`}</code>
          </pre>
        </div>

        {/* Key Concepts */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-semibold text-blue-900 mb-3">⚡ Real-time Updates</h4>
            <p className="text-blue-800 text-sm">
              State changes immediately trigger prop updates in child components.
            </p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 mb-3">🔄 Data Flow</h4>
            <p className="text-green-800 text-sm">
              Data flows down from parent to child through props, events flow up.
            </p>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
            <h4 className="font-semibold text-purple-900 mb-3">🎯 Reactivity</h4>
            <p className="text-purple-800 text-sm">
              React automatically re-renders components when their props or state change.
            </p>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter8;