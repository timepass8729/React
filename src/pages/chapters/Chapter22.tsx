import React, { useState } from 'react';
import ChapterLayout from '../../components/ChapterLayout';
import { ArrowRight, ArrowDown, Database, Eye, Shuffle } from 'lucide-react';

const Chapter22: React.FC = () => {
  const [selectedPattern, setSelectedPattern] = useState<'mvc' | 'flux'>('mvc');
  const [demoStep, setDemoStep] = useState(0);

  const mvcSteps = [
    'User interacts with View',
    'View sends input to Controller',
    'Controller updates Model',
    'Model notifies View of changes',
    'View re-renders with new data'
  ];

  const fluxSteps = [
    'User triggers Action',
    'Action dispatched to Dispatcher',
    'Dispatcher sends to all Stores',
    'Store updates and emits change',
    'View re-renders from Store data'
  ];

  const currentSteps = selectedPattern === 'mvc' ? mvcSteps : fluxSteps;

  return (
    <ChapterLayout
      chapterNumber={22}
      title="Flux vs MVC"
      description="Understanding the difference between MVC and Flux architectural patterns"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Architecture Patterns: MVC vs Flux</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            MVC (Model-View-Controller) and Flux are different architectural patterns for organizing application code. 
            React was built with Flux principles in mind, promoting unidirectional data flow.
          </p>
        </div>

        {/* Pattern Selector */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <div className="flex justify-center space-x-4 mb-6">
            <button
              onClick={() => setSelectedPattern('mvc')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                selectedPattern === 'mvc'
                  ? 'bg-red-600 text-white'
                  : 'bg-white border border-red-600 text-red-600 hover:bg-red-50'
              }`}
            >
              MVC Pattern
            </button>
            <button
              onClick={() => setSelectedPattern('flux')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                selectedPattern === 'flux'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-blue-600 text-blue-600 hover:bg-blue-50'
              }`}
            >
              Flux Pattern
            </button>
          </div>

          <div className="text-center">
            <button
              onClick={() => setDemoStep((demoStep + 1) % currentSteps.length)}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 mx-auto"
            >
              <Shuffle className="w-5 h-5" />
              <span>Next Step ({demoStep + 1}/{currentSteps.length})</span>
            </button>
          </div>
        </div>

        {/* MVC Pattern */}
        {selectedPattern === 'mvc' && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-red-900 mb-8 text-center">
              MVC (Model-View-Controller)
            </h3>
            
            {/* MVC Diagram */}
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                {/* Model */}
                <div className={`text-center ${demoStep === 2 || demoStep === 3 ? 'ring-4 ring-red-400 bg-red-100' : 'bg-white'} border-2 border-red-300 rounded-lg p-6 transition-all`}>
                  <Database className="w-12 h-12 text-red-600 mx-auto mb-3" />
                  <h4 className="text-lg font-bold text-red-900 mb-2">Model</h4>
                  <p className="text-red-700 text-sm">
                    Data and business logic. Manages application state and notifies views of changes.
                  </p>
                </div>

                {/* View */}
                <div className={`text-center ${demoStep === 0 || demoStep === 4 ? 'ring-4 ring-red-400 bg-red-100' : 'bg-white'} border-2 border-red-300 rounded-lg p-6 transition-all`}>
                  <Eye className="w-12 h-12 text-red-600 mx-auto mb-3" />
                  <h4 className="text-lg font-bold text-red-900 mb-2">View</h4>
                  <p className="text-red-700 text-sm">
                    User interface. Displays data from Model and sends user input to Controller.
                  </p>
                </div>

                {/* Controller */}
                <div className={`text-center ${demoStep === 1 ? 'ring-4 ring-red-400 bg-red-100' : 'bg-white'} border-2 border-red-300 rounded-lg p-6 transition-all`}>
                  <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold text-xl">C</span>
                  </div>
                  <h4 className="text-lg font-bold text-red-900 mb-2">Controller</h4>
                  <p className="text-red-700 text-sm">
                    Handles user input and coordinates between Model and View.
                  </p>
                </div>
              </div>

              {/* Data Flow Arrows */}
              <div className="relative">
                <div className="flex justify-center items-center space-x-4 mb-6">
                  <div className="text-center">
                    <ArrowRight className="w-8 h-8 text-red-500 mx-auto mb-2" />
                    <span className="text-xs text-red-600">User Input</span>
                  </div>
                  <div className="text-center">
                    <ArrowDown className="w-8 h-8 text-red-500 mx-auto mb-2" />
                    <span className="text-xs text-red-600">Updates</span>
                  </div>
                  <div className="text-center">
                    <ArrowRight className="w-8 h-8 text-red-500 mx-auto mb-2 transform rotate-180" />
                    <span className="text-xs text-red-600">Notifies</span>
                  </div>
                </div>
              </div>

              {/* Current Step */}
              <div className="bg-white border border-red-300 rounded-lg p-6 text-center">
                <h4 className="font-bold text-red-900 mb-2">Current Step:</h4>
                <p className="text-red-700 text-lg">{mvcSteps[demoStep]}</p>
              </div>
            </div>
          </div>
        )}

        {/* Flux Pattern */}
        {selectedPattern === 'flux' && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-blue-900 mb-8 text-center">
              Flux Architecture
            </h3>
            
            {/* Flux Diagram */}
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {/* Action */}
                <div className={`text-center ${demoStep === 0 ? 'ring-4 ring-blue-400 bg-blue-100' : 'bg-white'} border-2 border-blue-300 rounded-lg p-6 transition-all`}>
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold text-lg">A</span>
                  </div>
                  <h4 className="text-lg font-bold text-blue-900 mb-2">Action</h4>
                  <p className="text-blue-700 text-sm">
                    Describes what happened. Simple objects with type and payload.
                  </p>
                </div>

                {/* Dispatcher */}
                <div className={`text-center ${demoStep === 1 ? 'ring-4 ring-blue-400 bg-blue-100' : 'bg-white'} border-2 border-blue-300 rounded-lg p-6 transition-all`}>
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold text-lg">D</span>
                  </div>
                  <h4 className="text-lg font-bold text-blue-900 mb-2">Dispatcher</h4>
                  <p className="text-blue-700 text-sm">
                    Central hub. Broadcasts actions to all registered stores.
                  </p>
                </div>

                {/* Store */}
                <div className={`text-center ${demoStep === 2 || demoStep === 3 ? 'ring-4 ring-blue-400 bg-blue-100' : 'bg-white'} border-2 border-blue-300 rounded-lg p-6 transition-all`}>
                  <Database className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                  <h4 className="text-lg font-bold text-blue-900 mb-2">Store</h4>
                  <p className="text-blue-700 text-sm">
                    Application state and logic. Emits change events when updated.
                  </p>
                </div>

                {/* View */}
                <div className={`text-center ${demoStep === 4 ? 'ring-4 ring-blue-400 bg-blue-100' : 'bg-white'} border-2 border-blue-300 rounded-lg p-6 transition-all`}>
                  <Eye className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                  <h4 className="text-lg font-bold text-blue-900 mb-2">View</h4>
                  <p className="text-blue-700 text-sm">
                    React components. Listen to stores and trigger actions.
                  </p>
                </div>
              </div>

              {/* Unidirectional Flow */}
              <div className="flex justify-center items-center space-x-2 mb-6">
                <ArrowRight className="w-8 h-8 text-blue-500" />
                <ArrowRight className="w-8 h-8 text-blue-500" />
                <ArrowRight className="w-8 h-8 text-blue-500" />
                <div className="text-center">
                  <ArrowDown className="w-8 h-8 text-blue-500 mx-auto" />
                  <div className="w-px h-8 bg-blue-500 mx-auto"></div>
                  <ArrowRight className="w-8 h-8 text-blue-500 mx-auto transform rotate-180" />
                </div>
              </div>

              <div className="text-center mb-6">
                <span className="bg-blue-600 text-white px-4 py-2 rounded-full font-semibold">
                  Unidirectional Data Flow
                </span>
              </div>

              {/* Current Step */}
              <div className="bg-white border border-blue-300 rounded-lg p-6 text-center">
                <h4 className="font-bold text-blue-900 mb-2">Current Step:</h4>
                <p className="text-blue-700 text-lg">{fluxSteps[demoStep]}</p>
              </div>
            </div>
          </div>
        )}

        {/* Comparison Table */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <h3 className="text-xl font-semibold text-gray-900 p-6 border-b">Detailed Comparison</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Aspect</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-red-600">MVC</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-blue-600">Flux</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 font-medium text-gray-900">Data Flow</td>
                  <td className="px-6 py-4 text-red-700">Bidirectional - Views can update Models directly</td>
                  <td className="px-6 py-4 text-blue-700">Unidirectional - Always Action → Dispatcher → Store → View</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">Predictability</td>
                  <td className="px-6 py-4 text-red-700">Less predictable with complex interactions</td>
                  <td className="px-6 py-4 text-blue-700">Highly predictable due to unidirectional flow</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-gray-900">Debugging</td>
                  <td className="px-6 py-4 text-red-700">Harder to trace data changes</td>
                  <td className="px-6 py-4 text-blue-700">Easier - clear action → state change trail</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">Complexity</td>
                  <td className="px-6 py-4 text-red-700">Simple for small apps, complex for large ones</td>
                  <td className="px-6 py-4 text-blue-700">More boilerplate but scales better</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-gray-900">Testing</td>
                  <td className="px-6 py-4 text-red-700">Controllers can be hard to test</td>
                  <td className="px-6 py-4 text-blue-700">Pure functions are easy to test</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">React Fit</td>
                  <td className="px-6 py-4 text-red-700">Doesn't align well with React's philosophy</td>
                  <td className="px-6 py-4 text-blue-700">Perfect fit - React was designed with Flux in mind</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Code Examples */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h4 className="font-semibold text-red-900 mb-4">MVC Example (Traditional)</h4>
            <pre className="text-sm overflow-x-auto text-red-800 bg-white p-4 rounded">
              <code>{`// Model
class UserModel {
  constructor() {
    this.users = [];
    this.observers = [];
  }
  
  addUser(user) {
    this.users.push(user);
    this.notifyObservers();
  }
  
  notifyObservers() {
    this.observers.forEach(obs => obs.update());
  }
}

// View
class UserView {
  constructor(model) {
    this.model = model;
    this.model.observers.push(this);
  }
  
  update() {
    // Re-render with new data
    this.render();
  }
  
  render() {
    // Display users from model
  }
}

// Controller
class UserController {
  constructor(model, view) {
    this.model = model;
    this.view = view;
  }
  
  handleAddUser(userData) {
    this.model.addUser(userData);
  }
}`}</code>
            </pre>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-semibold text-blue-900 mb-4">Flux Example (React)</h4>
            <pre className="text-sm overflow-x-auto text-blue-800 bg-white p-4 rounded">
              <code>{`// Action
const addUser = (userData) => ({
  type: 'ADD_USER',
  payload: userData
});

// Store (using useReducer)
const userReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_USER':
      return {
        ...state,
        users: [...state.users, action.payload]
      };
    default:
      return state;
  }
};

// View (React Component)
const UserList = () => {
  const [state, dispatch] = useReducer(userReducer, {
    users: []
  });
  
  const handleAddUser = (userData) => {
    dispatch(addUser(userData));
  };
  
  return (
    <div>
      {state.users.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
      <button onClick={() => handleAddUser(newUser)}>
        Add User
      </button>
    </div>
  );
};`}</code>
            </pre>
          </div>
        </div>

        {/* Modern Context */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <h4 className="font-semibold text-green-900 mb-4">🚀 Modern React Patterns</h4>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-green-800">
            <div>
              <h5 className="font-medium mb-2">Flux Evolution in React:</h5>
              <ul className="space-y-1">
                <li>• Redux - Predictable state container</li>
                <li>• useReducer - Built-in Flux-like pattern</li>
                <li>• Zustand - Lightweight state management</li>
                <li>• React Query - Server state management</li>
                <li>• Recoil - Experimental atomic state</li>
              </ul>
            </div>
            <div>
              <h5 className="font-medium mb-2">Key Benefits of Flux in React:</h5>
              <ul className="space-y-1">
                <li>• Predictable state updates</li>
                <li>• Time-travel debugging</li>
                <li>• Easy testing with pure functions</li>
                <li>• Clear data flow visualization</li>
                <li>• Better separation of concerns</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter22;