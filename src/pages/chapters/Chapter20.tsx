import React, { useReducer, useState } from 'react';
import ChapterLayout from '../../components/ChapterLayout';
import { Plus, Minus, RotateCcw, Activity, Target, TrendingUp } from 'lucide-react';

// Define action types
type CounterAction = 
  | { type: 'INCREMENT'; payload?: number }
  | { type: 'DECREMENT'; payload?: number }
  | { type: 'RESET' }
  | { type: 'SET_VALUE'; payload: number }
  | { type: 'MULTIPLY'; payload: number }
  | { type: 'ADD_TO_HISTORY'; payload: string };

// Define state shape
interface CounterState {
  count: number;
  history: Array<{ action: string; value: number; timestamp: Date }>;
}

// Initial state
const initialState: CounterState = {
  count: 0,
  history: []
};

// Reducer function
const counterReducer = (state: CounterState, action: CounterAction): CounterState => {
  const addToHistory = (actionName: string, newValue: number) => ({
    action: actionName,
    value: newValue,
    timestamp: new Date()
  });

  switch (action.type) {
    case 'INCREMENT':
      const incrementAmount = action.payload || 1;
      const newIncrementValue = state.count + incrementAmount;
      return {
        ...state,
        count: newIncrementValue,
        history: [addToHistory(`+${incrementAmount}`, newIncrementValue), ...state.history.slice(0, 9)]
      };

    case 'DECREMENT':
      const decrementAmount = action.payload || 1;
      const newDecrementValue = state.count - decrementAmount;
      return {
        ...state,
        count: newDecrementValue,
        history: [addToHistory(`-${decrementAmount}`, newDecrementValue), ...state.history.slice(0, 9)]
      };

    case 'RESET':
      return {
        ...state,
        count: 0,
        history: [addToHistory('Reset', 0), ...state.history.slice(0, 9)]
      };

    case 'SET_VALUE':
      return {
        ...state,
        count: action.payload,
        history: [addToHistory(`Set to ${action.payload}`, action.payload), ...state.history.slice(0, 9)]
      };

    case 'MULTIPLY':
      const multipliedValue = state.count * action.payload;
      return {
        ...state,
        count: multipliedValue,
        history: [addToHistory(`×${action.payload}`, multipliedValue), ...state.history.slice(0, 9)]
      };

    default:
      return state;
  }
};

// Advanced todo reducer example
type TodoAction =
  | { type: 'ADD_TODO'; payload: { id: string; text: string } }
  | { type: 'TOGGLE_TODO'; payload: string }
  | { type: 'DELETE_TODO'; payload: string }
  | { type: 'SET_FILTER'; payload: 'all' | 'active' | 'completed' }
  | { type: 'CLEAR_COMPLETED' };

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

interface TodoState {
  todos: Todo[];
  filter: 'all' | 'active' | 'completed';
}

const todoInitialState: TodoState = {
  todos: [
    { id: '1', text: 'Learn useReducer', completed: false },
    { id: '2', text: 'Build a todo app', completed: false },
    { id: '3', text: 'Master React hooks', completed: true }
  ],
  filter: 'all'
};

const todoReducer = (state: TodoState, action: TodoAction): TodoState => {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, { ...action.payload, completed: false }]
      };
    
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      };
    
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload)
      };
    
    case 'SET_FILTER':
      return {
        ...state,
        filter: action.payload
      };
    
    case 'CLEAR_COMPLETED':
      return {
        ...state,
        todos: state.todos.filter(todo => !todo.completed)
      };
    
    default:
      return state;
  }
};

const Chapter20: React.FC = () => {
  const [state, dispatch] = useReducer(counterReducer, initialState);
  const [todoState, todoDispatch] = useReducer(todoReducer, todoInitialState);
  const [customValue, setCustomValue] = useState(10);
  const [newTodo, setNewTodo] = useState('');

  // Filter todos based on current filter
  const filteredTodos = todoState.todos.filter(todo => {
    switch (todoState.filter) {
      case 'active': return !todo.completed;
      case 'completed': return todo.completed;
      default: return true;
    }
  });

  const addTodo = () => {
    if (newTodo.trim()) {
      todoDispatch({
        type: 'ADD_TODO',
        payload: {
          id: Date.now().toString(),
          text: newTodo.trim()
        }
      });
      setNewTodo('');
    }
  };

  const getCountColor = () => {
    if (state.count < 0) return 'text-red-600';
    if (state.count === 0) return 'text-gray-600';
    if (state.count > 100) return 'text-orange-600';
    return 'text-blue-600';
  };

  const stats = {
    totalActions: state.history.length,
    maxValue: Math.max(...state.history.map(h => h.value), state.count),
    minValue: Math.min(...state.history.map(h => h.value), state.count),
    activeTodos: todoState.todos.filter(t => !t.completed).length,
    completedTodos: todoState.todos.filter(t => t.completed).length
  };

  return (
    <ChapterLayout
      chapterNumber={20}
      title="React Hooks (useReducer)"
      description="Master useReducer for complex state management with predictable state transitions"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">useReducer Hook</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            useReducer is perfect for managing complex state logic. It's similar to Redux but built into React. 
            Use it when useState becomes too complex or when you need predictable state transitions.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-blue-100 rounded-lg p-4 text-center">
            <div className={`text-2xl font-bold ${getCountColor()}`}>{state.count}</div>
            <div className="text-sm text-gray-600">Current Count</div>
          </div>
          <div className="bg-green-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{stats.totalActions}</div>
            <div className="text-sm text-gray-600">Total Actions</div>
          </div>
          <div className="bg-purple-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{stats.maxValue}</div>
            <div className="text-sm text-gray-600">Max Value</div>
          </div>
          <div className="bg-orange-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">{stats.activeTodos}</div>
            <div className="text-sm text-gray-600">Active Todos</div>
          </div>
          <div className="bg-pink-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-pink-600">{stats.completedTodos}</div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>
        </div>

        {/* Counter Demo */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
          <h3 className="text-xl font-semibold text-blue-900 mb-6 flex items-center">
            <Activity className="w-6 h-6 mr-2" />
            Counter with useReducer
          </h3>
          
          <div className="text-center mb-8">
            <div className={`text-6xl font-bold mb-4 ${getCountColor()}`}>
              {state.count}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Basic Actions */}
            <div>
              <h4 className="font-medium text-blue-800 mb-4">Basic Actions</h4>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => dispatch({ type: 'DECREMENT' })}
                  className="flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-semibold transition-colors"
                >
                  <Minus className="w-5 h-5" />
                  <span>-1</span>
                </button>
                
                <button
                  onClick={() => dispatch({ type: 'INCREMENT' })}
                  className="flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-semibold transition-colors"
                >
                  <Plus className="w-5 h-5" />
                  <span>+1</span>
                </button>
                
                <button
                  onClick={() => dispatch({ type: 'DECREMENT', payload: 5 })}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  -5
                </button>
                
                <button
                  onClick={() => dispatch({ type: 'INCREMENT', payload: 5 })}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  +5
                </button>
              </div>
              
              <button
                onClick={() => dispatch({ type: 'RESET' })}
                className="w-full mt-4 flex items-center justify-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Advanced Actions */}
            <div>
              <h4 className="font-medium text-blue-800 mb-4">Advanced Actions</h4>
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={customValue}
                    onChange={(e) => setCustomValue(Number(e.target.value))}
                    className="flex-1 border border-blue-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={() => dispatch({ type: 'SET_VALUE', payload: customValue })}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-1"
                  >
                    <Target className="w-4 h-4" />
                    <span>Set</span>
                  </button>
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  {[2, 3, 10].map(multiplier => (
                    <button
                      key={multiplier}
                      onClick={() => dispatch({ type: 'MULTIPLY', payload: multiplier })}
                      className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded-lg font-medium transition-colors"
                    >
                      ×{multiplier}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Todo App Demo */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-8">
          <h3 className="text-xl font-semibold text-green-900 mb-6 flex items-center">
            <TrendingUp className="w-6 h-6 mr-2" />
            Todo App with useReducer
          </h3>
          
          {/* Add Todo */}
          <div className="flex gap-2 mb-6">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTodo()}
              className="flex-1 border border-green-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500"
              placeholder="Add a new todo..."
            />
            <button
              onClick={addTodo}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add</span>
            </button>
          </div>

          {/* Filters */}
          <div className="flex space-x-2 mb-6">
            {(['all', 'active', 'completed'] as const).map(filter => (
              <button
                key={filter}
                onClick={() => todoDispatch({ type: 'SET_FILTER', payload: filter })}
                className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                  todoState.filter === filter
                    ? 'bg-green-600 text-white'
                    : 'bg-white border border-green-300 text-green-700 hover:bg-green-100'
                }`}
              >
                {filter}
              </button>
            ))}
            <button
              onClick={() => todoDispatch({ type: 'CLEAR_COMPLETED' })}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Clear Completed
            </button>
          </div>

          {/* Todo List */}
          <div className="space-y-2">
            {filteredTodos.map(todo => (
              <div
                key={todo.id}
                className={`flex items-center space-x-3 p-3 bg-white border border-green-200 rounded-lg ${
                  todo.completed ? 'opacity-60' : ''
                }`}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => todoDispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
                  className="w-5 h-5 text-green-600 rounded focus:ring-2 focus:ring-green-500"
                />
                <span className={`flex-1 ${todo.completed ? 'line-through text-gray-500' : ''}`}>
                  {todo.text}
                </span>
                <button
                  onClick={() => todoDispatch({ type: 'DELETE_TODO', payload: todo.id })}
                  className="text-red-600 hover:text-red-800 p-1"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          {filteredTodos.length === 0 && (
            <div className="text-center py-8 text-green-600">
              No todos to display for current filter.
            </div>
          )}
        </div>

        {/* Action History */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Counter Action History</h3>
          
          {state.history.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No actions yet. Try the counter buttons above!</p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {state.history.map((entry, index) => (
                <div 
                  key={index}
                  className="flex justify-between items-center p-3 bg-white rounded-lg border text-sm"
                >
                  <div className="flex items-center space-x-3">
                    <span className="font-mono bg-gray-100 px-2 py-1 rounded text-xs">
                      {entry.timestamp.toLocaleTimeString()}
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
        </div>

        {/* Code Examples */}
        <div className="bg-gray-900 text-green-400 rounded-lg p-6">
          <h4 className="text-white text-lg font-semibold mb-4">useReducer Implementation:</h4>
          <pre className="text-sm overflow-x-auto">
            <code>{`// 1. Define action types (TypeScript)
type CounterAction = 
  | { type: 'INCREMENT'; payload?: number }
  | { type: 'DECREMENT'; payload?: number }
  | { type: 'RESET' }
  | { type: 'SET_VALUE'; payload: number };

// 2. Define state shape
interface CounterState {
  count: number;
  history: Array<{ action: string; value: number }>;
}

// 3. Initial state
const initialState: CounterState = {
  count: 0,
  history: []
};

// 4. Reducer function
const counterReducer = (state: CounterState, action: CounterAction): CounterState => {
  switch (action.type) {
    case 'INCREMENT':
      const newValue = state.count + (action.payload || 1);
      return {
        ...state,
        count: newValue,
        history: [{ action: \`+\${action.payload || 1}\`, value: newValue }, ...state.history]
      };
      
    case 'DECREMENT':
      const decrementValue = state.count - (action.payload || 1);
      return {
        ...state,
        count: decrementValue,
        history: [{ action: \`-\${action.payload || 1}\`, value: decrementValue }, ...state.history]
      };
      
    case 'RESET':
      return {
        ...state,
        count: 0,
        history: [{ action: 'Reset', value: 0 }, ...state.history]
      };
      
    case 'SET_VALUE':
      return {
        ...state,
        count: action.payload,
        history: [{ action: \`Set to \${action.payload}\`, value: action.payload }, ...state.history]
      };
      
    default:
      return state;
  }
};

// 5. Use in component
const Counter = () => {
  const [state, dispatch] = useReducer(counterReducer, initialState);
  
  return (
    <div>
      <h1>Count: {state.count}</h1>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>
        +1
      </button>
      <button onClick={() => dispatch({ type: 'INCREMENT', payload: 5 })}>
        +5
      </button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>
        -1
      </button>
      <button onClick={() => dispatch({ type: 'RESET' })}>
        Reset
      </button>
      <button onClick={() => dispatch({ type: 'SET_VALUE', payload: 10 })}>
        Set to 10
      </button>
    </div>
  );
};`}</code>
          </pre>
        </div>

        {/* Comparison and Best Practices */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 mb-4">✅ When to use useReducer</h4>
            <ul className="space-y-2 text-green-800 text-sm">
              <li>• Complex state logic with multiple sub-values</li>
              <li>• State transitions depend on previous state</li>
              <li>• Managing state across multiple components</li>
              <li>• When you want predictable state updates</li>
              <li>• Complex forms with validation</li>
              <li>• Undo/redo functionality</li>
            </ul>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-semibold text-blue-900 mb-4">🆚 useState vs useReducer</h4>
            <div className="space-y-3 text-blue-800 text-sm">
              <div>
                <strong>useState:</strong> Simple state updates, independent state variables
              </div>
              <div>
                <strong>useReducer:</strong> Complex logic, related state updates, state history
              </div>
              <div className="bg-blue-100 p-3 rounded">
                <strong>Rule of thumb:</strong> Start with useState, upgrade to useReducer when state logic becomes complex
              </div>
            </div>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter20;