import React, { Component } from 'react';
import ChapterLayout from '../../components/ChapterLayout';

// Class component demonstrating constructor
class ConstructorDemo extends Component {
  constructor(props) {
    super(props);
    
    // Initialize state in constructor
    this.state = {
      message: 'Component initialized!',
      initTime: new Date().toLocaleTimeString(),
      clickCount: 0,
      logs: ['Constructor called']
    };
    
    // Bind methods in constructor (alternative to arrow functions)
    this.handleClick = this.handleClick.bind(this);
    this.addLog = this.addLog.bind(this);
    
    // Log constructor call
    console.log('Constructor executed at:', this.state.initTime);
    
    // Demonstrate constructor use cases
    this.initTime = Date.now();
    this.uniqueId = Math.random().toString(36).substr(2, 9);
  }

  componentDidMount() {
    this.addLog('componentDidMount called');
  }

  addLog = (message) => {
    this.setState(prevState => ({
      logs: [...prevState.logs, `${new Date().toLocaleTimeString()}: ${message}`]
    }));
  }

  handleClick() {
    this.setState(prevState => ({
      clickCount: prevState.clickCount + 1
    }));
    this.addLog(`Button clicked (count: ${this.state.clickCount + 1})`);
  }

  handleMessageChange = (e) => {
    this.setState({ message: e.target.value });
    this.addLog('Message updated');
  }

  render() {
    const { message, initTime, clickCount, logs } = this.state;
    
    return (
      <div className="space-y-6">
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-purple-900 mb-4">
            🏗️ Constructor Demo Component
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-purple-800 mb-3">Component Info:</h4>
              <ul className="space-y-2 text-sm text-purple-700">
                <li><strong>Initialized at:</strong> {initTime}</li>
                <li><strong>Unique ID:</strong> {this.uniqueId}</li>
                <li><strong>Click count:</strong> {clickCount}</li>
                <li><strong>Lifetime:</strong> {((Date.now() - this.initTime) / 1000).toFixed(1)}s</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium text-purple-800 mb-3">Interactive Controls:</h4>
              <div className="space-y-3">
                <button
                  onClick={this.handleClick}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Click Me ({clickCount})
                </button>
                
                <input
                  type="text"
                  value={message}
                  onChange={this.handleMessageChange}
                  className="w-full border border-purple-300 rounded-lg px-3 py-2"
                  placeholder="Update message..."
                />
              </div>
            </div>
          </div>
          
          <div className="mt-6">
            <p className="text-lg font-medium text-purple-900 mb-2">Current Message:</p>
            <div className="bg-white border border-purple-300 rounded-lg p-4">
              <p className="text-purple-800">{message}</p>
            </div>
          </div>
        </div>

        {/* Lifecycle Logs */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h4 className="font-medium text-gray-900 mb-3">📋 Component Lifecycle Logs:</h4>
          <div className="bg-white border rounded-lg p-4 h-40 overflow-y-auto">
            {logs.map((log, index) => (
              <div key={index} className="text-sm text-gray-600 py-1 border-b border-gray-100 last:border-b-0">
                {log}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
}

const Chapter9: React.FC = () => {
  return (
    <ChapterLayout
      chapterNumber={9}
      title="React Component API (Constructor)"
      description="Understanding the constructor method in class components and its use cases"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Component Constructor</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            The constructor is the first method called when a class component is created. 
            It's used for initializing state, binding methods, and setting up initial values.
          </p>
        </div>

        {/* Constructor Use Cases */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">🎯</div>
            <h4 className="font-semibold text-blue-900 mb-2">Initialize State</h4>
            <p className="text-blue-700 text-sm">Set initial state values</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">🔗</div>
            <h4 className="font-semibold text-green-900 mb-2">Bind Methods</h4>
            <p className="text-green-700 text-sm">Bind event handlers to this</p>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">⚙️</div>
            <h4 className="font-semibold text-purple-900 mb-2">Setup Values</h4>
            <p className="text-purple-700 text-sm">Initialize non-state properties</p>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">📞</div>
            <h4 className="font-semibold text-orange-900 mb-2">Call super()</h4>
            <p className="text-orange-700 text-sm">Initialize parent class</p>
          </div>
        </div>

        {/* Live Demo */}
        <ConstructorDemo />

        {/* Code Example */}
        <div className="bg-gray-900 text-green-400 rounded-lg p-6">
          <h4 className="text-white text-lg font-semibold mb-4">Constructor Example:</h4>
          <pre className="text-sm overflow-x-auto">
            <code>{`class MyComponent extends Component {
  constructor(props) {
    super(props); // Must call super() first
    
    // Initialize state
    this.state = {
      message: 'Hello World',
      count: 0,
      initTime: new Date().toLocaleTimeString()
    };
    
    // Bind methods (if not using arrow functions)
    this.handleClick = this.handleClick.bind(this);
    
    // Setup other properties
    this.uniqueId = Math.random().toString(36);
    
    console.log('Component constructed!');
  }
  
  handleClick() {
    this.setState({ count: this.state.count + 1 });
  }
  
  render() {
    return (
      <div>
        <p>{this.state.message}</p>
        <p>Count: {this.state.count}</p>
        <button onClick={this.handleClick}>
          Click me
        </button>
      </div>
    );
  }
}`}</code>
          </pre>
        </div>

        {/* Important Notes */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h4 className="font-semibold text-yellow-900 mb-4">⚠️ Important Constructor Rules:</h4>
          <ul className="space-y-2 text-yellow-800">
            <li className="flex items-start">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3"></span>
              Always call <code className="bg-yellow-200 px-1 rounded">super(props)</code> as the first statement
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3"></span>
              Never call <code className="bg-yellow-200 px-1 rounded">setState()</code> in the constructor
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3"></span>
              Use direct assignment for initial state: <code className="bg-yellow-200 px-1 rounded">this.state = {`{}`}</code>
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3"></span>
              Modern React prefers functional components with hooks over class components
            </li>
          </ul>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter9;