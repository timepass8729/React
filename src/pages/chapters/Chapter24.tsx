import React, { useState } from 'react';
import ChapterLayout from '../../components/ChapterLayout';
import { Play, CheckCircle, XCircle, Clock, FileText } from 'lucide-react';

// Simple Button Component for testing
const Button: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}> = ({ children, onClick, variant = 'primary', disabled = false }) => {
  const baseClasses = "px-4 py-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2";
  const variantClasses = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500 disabled:bg-blue-300",
    secondary: "bg-gray-600 hover:bg-gray-700 text-white focus:ring-gray-500 disabled:bg-gray-300",
    danger: "bg-red-600 hover:bg-red-700 text-white focus:ring-red-500 disabled:bg-red-300"
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

// Counter Component for testing
const Counter: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="text-center">
        <div className="text-3xl font-bold text-blue-600 mb-4" data-testid="counter-value">
          {count}
        </div>
        <div className="space-x-2">
          <Button onClick={() => setCount(count - 1)} variant="danger" data-testid="decrement-btn">
            -1
          </Button>
          <Button onClick={() => setCount(0)} variant="secondary" data-testid="reset-btn">
            Reset
          </Button>
          <Button onClick={() => setCount(count + 1)} data-testid="increment-btn">
            +1
          </Button>
        </div>
      </div>
    </div>
  );
};

// Form Component for testing
const LoginForm: React.FC<{ onSubmit: (email: string, password: string) => void }> = ({ onSubmit }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { email?: string; password?: string } = {};

    if (!email) newErrors.email = 'Email is required';
    if (!password) newErrors.password = 'Password is required';
    if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSubmit(email, password);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-lg p-6 space-y-4" data-testid="login-form">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your email"
          data-testid="email-input"
        />
        {errors.email && <p className="text-red-600 text-sm mt-1" data-testid="email-error">{errors.email}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your password"
          data-testid="password-input"
        />
        {errors.password && <p className="text-red-600 text-sm mt-1" data-testid="password-error">{errors.password}</p>}
      </div>

      <Button type="submit" data-testid="submit-btn">
        Sign In
      </Button>
    </form>
  );
};

const Chapter24: React.FC = () => {
  const [testResults, setTestResults] = useState<Array<{
    name: string;
    status: 'passed' | 'failed' | 'pending';
    duration: number;
    error?: string;
  }>>([]);
  const [isRunning, setIsRunning] = useState(false);

  // Simulate running tests
  const runTests = async () => {
    setIsRunning(true);
    setTestResults([]);

    const tests = [
      { name: 'Button renders correctly', shouldPass: true },
      { name: 'Button calls onClick when clicked', shouldPass: true },
      { name: 'Button is disabled when disabled prop is true', shouldPass: true },
      { name: 'Counter starts at 0', shouldPass: true },
      { name: 'Counter increments when + button clicked', shouldPass: true },
      { name: 'Counter decrements when - button clicked', shouldPass: true },
      { name: 'Counter resets to 0 when reset button clicked', shouldPass: true },
      { name: 'Form shows validation errors for empty fields', shouldPass: true },
      { name: 'Form validates email format', shouldPass: Math.random() > 0.3 },
      { name: 'Form submits with valid data', shouldPass: Math.random() > 0.2 },
    ];

    for (let i = 0; i < tests.length; i++) {
      const test = tests[i];
      await new Promise(resolve => setTimeout(resolve, 200 + Math.random() * 300));

      const result = {
        name: test.name,
        status: test.shouldPass ? 'passed' : 'failed' as const,
        duration: 50 + Math.random() * 200,
        error: !test.shouldPass ? 'AssertionError: Expected true but received false' : undefined
      };

      setTestResults(prev => [...prev, result]);
    }

    setIsRunning(false);
  };

  const handleLoginSubmit = (email: string, password: string) => {
    alert(`Login attempted with: ${email} / ${password}`);
  };

  const passedTests = testResults.filter(t => t.status === 'passed').length;
  const failedTests = testResults.filter(t => t.status === 'failed').length;
  const totalDuration = testResults.reduce((sum, test) => sum + test.duration, 0);

  return (
    <ChapterLayout
      chapterNumber={24}
      title="Unit Testing (Jest)"
      description="Learn React component testing with Jest and React Testing Library examples"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Unit Testing React Components</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Testing ensures your React components work correctly and helps prevent regressions. 
            We'll use Jest and React Testing Library to test component behavior, not implementation details.
          </p>
        </div>

        {/* Test Runner */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-green-900 flex items-center">
              <Play className="w-6 h-6 mr-2" />
              Test Runner
            </h3>
            <button
              onClick={runTests}
              disabled={isRunning}
              className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
                isRunning
                  ? 'bg-yellow-600 text-white cursor-wait'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              {isRunning ? (
                <>
                  <Clock className="w-5 h-5 animate-spin" />
                  <span>Running Tests...</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  <span>Run Tests</span>
                </>
              )}
            </button>
          </div>

          {/* Test Results */}
          {testResults.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-green-800 font-medium">{passedTests} Passed</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <XCircle className="w-5 h-5 text-red-600" />
                    <span className="text-red-800 font-medium">{failedTests} Failed</span>
                  </div>
                </div>
                <div className="text-gray-600 text-sm">
                  Total: {totalDuration.toFixed(0)}ms
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4 font-mono text-sm max-h-96 overflow-y-auto">
                {testResults.map((test, index) => (
                  <div key={index} className="flex items-start justify-between py-2 border-b border-gray-100 last:border-b-0">
                    <div className="flex items-center space-x-3">
                      {test.status === 'passed' ? (
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className={`${test.status === 'passed' ? 'text-green-800' : 'text-red-800'}`}>
                          {test.name}
                        </div>
                        {test.error && (
                          <div className="text-red-600 text-xs mt-1">{test.error}</div>
                        )}
                      </div>
                    </div>
                    <span className="text-gray-500 text-xs">
                      {test.duration.toFixed(0)}ms
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Demo Components */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Counter Component */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Counter Component (Test Subject)</h3>
            <Counter />
          </div>

          {/* Login Form */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Login Form (Test Subject)</h3>
            <LoginForm onSubmit={handleLoginSubmit} />
          </div>
        </div>

        {/* Test Examples */}
        <div className="bg-gray-900 text-green-400 rounded-lg p-6">
          <h4 className="text-white text-lg font-semibold mb-4 flex items-center">
            <FileText className="w-5 h-5 mr-2" />
            Test Examples:
          </h4>
          <pre className="text-sm overflow-x-auto">
            <code>{`// Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Button } from './Button';

describe('Button Component', () => {
  test('renders correctly', () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeInTheDocument();
  });

  test('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('is disabled when disabled prop is true', () => {
    render(<Button disabled>Click me</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  test('applies correct CSS classes based on variant', () => {
    render(<Button variant="danger">Delete</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('bg-red-600');
  });
});

// Counter.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Counter } from './Counter';

describe('Counter Component', () => {
  test('starts at 0', () => {
    render(<Counter />);
    const counter = screen.getByTestId('counter-value');
    expect(counter).toHaveTextContent('0');
  });

  test('increments when + button is clicked', () => {
    render(<Counter />);
    const incrementBtn = screen.getByTestId('increment-btn');
    const counter = screen.getByTestId('counter-value');
    
    fireEvent.click(incrementBtn);
    expect(counter).toHaveTextContent('1');
    
    fireEvent.click(incrementBtn);
    expect(counter).toHaveTextContent('2');
  });

  test('decrements when - button is clicked', () => {
    render(<Counter />);
    const decrementBtn = screen.getByTestId('decrement-btn');
    const counter = screen.getByTestId('counter-value');
    
    fireEvent.click(decrementBtn);
    expect(counter).toHaveTextContent('-1');
  });

  test('resets to 0 when reset button is clicked', () => {
    render(<Counter />);
    const incrementBtn = screen.getByTestId('increment-btn');
    const resetBtn = screen.getByTestId('reset-btn');
    const counter = screen.getByTestId('counter-value');
    
    fireEvent.click(incrementBtn);
    fireEvent.click(incrementBtn);
    expect(counter).toHaveTextContent('2');
    
    fireEvent.click(resetBtn);
    expect(counter).toHaveTextContent('0');
  });
});

// LoginForm.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginForm } from './LoginForm';

describe('LoginForm Component', () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    mockOnSubmit.mockClear();
  });

  test('shows validation errors for empty fields', async () => {
    render(<LoginForm onSubmit={mockOnSubmit} />);
    
    const submitBtn = screen.getByTestId('submit-btn');
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByTestId('email-error')).toHaveTextContent('Email is required');
      expect(screen.getByTestId('password-error')).toHaveTextContent('Password is required');
    });

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  test('validates password length', async () => {
    const user = userEvent.setup();
    render(<LoginForm onSubmit={mockOnSubmit} />);
    
    const emailInput = screen.getByTestId('email-input');
    const passwordInput = screen.getByTestId('password-input');
    const submitBtn = screen.getByTestId('submit-btn');

    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, '123');
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByTestId('password-error')).toHaveTextContent(
        'Password must be at least 6 characters'
      );
    });
  });

  test('submits form with valid data', async () => {
    const user = userEvent.setup();
    render(<LoginForm onSubmit={mockOnSubmit} />);
    
    const emailInput = screen.getByTestId('email-input');
    const passwordInput = screen.getByTestId('password-input');
    const submitBtn = screen.getByTestId('submit-btn');

    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'password123');
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith('test@example.com', 'password123');
    });
  });
});

// Hooks.test.tsx
import { renderHook, act } from '@testing-library/react';
import { useCounter } from './useCounter';

describe('useCounter Hook', () => {
  test('should initialize with default value', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });

  test('should initialize with custom value', () => {
    const { result } = renderHook(() => useCounter(5));
    expect(result.current.count).toBe(5);
  });

  test('should increment count', () => {
    const { result } = renderHook(() => useCounter());
    
    act(() => {
      result.current.increment();
    });
    
    expect(result.current.count).toBe(1);
  });

  test('should decrement count', () => {
    const { result } = renderHook(() => useCounter(5));
    
    act(() => {
      result.current.decrement();
    });
    
    expect(result.current.count).toBe(4);
  });
});`}</code>
          </pre>
        </div>

        {/* Testing Best Practices */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 mb-4">✅ Testing Best Practices</h4>
            <ul className="space-y-2 text-green-800 text-sm">
              <li>• Test behavior, not implementation details</li>
              <li>• Use semantic queries (getByRole, getByLabelText)</li>
              <li>• Write descriptive test names</li>
              <li>• Use data-testid sparingly, prefer semantic selectors</li>
              <li>• Test user interactions, not internal state</li>
              <li>• Mock external dependencies appropriately</li>
              <li>• Keep tests isolated and independent</li>
              <li>• Test edge cases and error scenarios</li>
            </ul>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-semibold text-blue-900 mb-4">🧪 Types of Tests</h4>
            <div className="space-y-3 text-blue-800 text-sm">
              <div>
                <strong>Unit Tests:</strong> Test individual components in isolation
              </div>
              <div>
                <strong>Integration Tests:</strong> Test components working together
              </div>
              <div>
                <strong>End-to-End Tests:</strong> Test complete user workflows
              </div>
              <div className="bg-blue-100 p-3 rounded">
                <strong>Testing Pyramid:</strong> Many unit tests, some integration tests, few e2e tests
              </div>
            </div>
          </div>
        </div>

        {/* Jest Setup */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h4 className="font-semibold text-yellow-900 mb-4">📋 Jest Setup & Configuration</h4>
          <pre className="text-sm overflow-x-auto text-yellow-800 bg-white p-4 rounded">
            <code>{`// package.json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  },
  "devDependencies": {
    "@testing-library/react": "^13.0.0",
    "@testing-library/jest-dom": "^5.16.0",
    "@testing-library/user-event": "^14.0.0",
    "jest": "^29.0.0",
    "jest-environment-jsdom": "^29.0.0"
  }
}

// jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  moduleNameMapping: {
    '\\\\.(css|less|scss)$': 'identity-obj-proxy',
  },
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
  ],
};

// setupTests.ts
import '@testing-library/jest-dom';`}</code>
          </pre>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter24;