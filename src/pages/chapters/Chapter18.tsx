import React, { useState, useEffect } from 'react';
import ChapterLayout from '../../components/ChapterLayout';
import { Play, Pause, RotateCcw, Settings, Activity } from 'lucide-react';

const Chapter18: React.FC = () => {
  const [time, setTime] = useState(new Date());
  const [isRunning, setIsRunning] = useState(true);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [onlineStatus, setOnlineStatus] = useState(navigator.onLine);

  // Clock effect - runs every second when isRunning is true
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Cleanup function - runs when component unmounts or dependencies change
    return () => {
      clearInterval(interval);
    };
  }, [isRunning]); // Dependency array - effect reruns when isRunning changes

  // Timer effect
  useEffect(() => {
    if (!isTimerRunning) return;

    const interval = setInterval(() => {
      setTimerSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerRunning]);

  // Window resize effect - runs once on mount, cleans up on unmount
  useEffect(() => {
    const updateWindowSize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    // Set initial size
    updateWindowSize();

    // Add event listener
    window.addEventListener('resize', updateWindowSize);

    // Cleanup function
    return () => {
      window.removeEventListener('resize', updateWindowSize);
    };
  }, []); // Empty dependency array - runs only once

  // Mouse position effect
  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    document.addEventListener('mousemove', updateMousePosition);

    return () => {
      document.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  // Online status effect
  useEffect(() => {
    const updateOnlineStatus = () => setOnlineStatus(navigator.onLine);

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, []);

  // Document title effect - updates browser tab title
  useEffect(() => {
    document.title = `Timer: ${formatTime(timerSeconds)} | React Learning`;

    // Cleanup
    return () => {
      document.title = 'React Learning Playground';
    };
  }, [timerSeconds]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const resetTimer = () => {
    setTimerSeconds(0);
    setIsTimerRunning(false);
  };

  return (
    <ChapterLayout
      chapterNumber={18}
      title="React Hooks (useEffect)"
      description="Master the useEffect hook with timers, event listeners, and side effects"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">useEffect Hook Deep Dive</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            useEffect handles side effects in functional components: API calls, timers, 
            subscriptions, and DOM manipulation. It replaces lifecycle methods from class components.
          </p>
        </div>

        {/* Live Clock */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-blue-900 mb-6 flex items-center justify-center">
              <Activity className="w-6 h-6 mr-2" />
              Live Clock
            </h3>
            
            <div className="text-6xl font-mono font-bold text-blue-600 mb-4">
              {time.toLocaleTimeString()}
            </div>
            
            <div className="text-lg text-blue-800 mb-6">
              {time.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
            
            <button
              onClick={() => setIsRunning(!isRunning)}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2 mx-auto ${
                isRunning 
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              <span>{isRunning ? 'Pause' : 'Start'} Clock</span>
            </button>
          </div>
        </div>

        {/* Stopwatch Timer */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-8">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-green-900 mb-6 flex items-center justify-center">
              <Settings className="w-6 h-6 mr-2" />
              Stopwatch Timer
            </h3>
            
            <div className="text-5xl font-mono font-bold text-green-600 mb-6">
              {formatTime(timerSeconds)}
            </div>
            
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className={`px-6 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2 ${
                  isTimerRunning 
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {isTimerRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                <span>{isTimerRunning ? 'Stop' : 'Start'}</span>
              </button>
              
              <button
                onClick={resetTimer}
                className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold transition-colors flex items-center space-x-2"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* System Information */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-purple-900 mb-4">Window Information</h3>
            <div className="space-y-3 text-purple-800">
              <div className="flex justify-between">
                <span>Width:</span>
                <span className="font-mono">{windowSize.width}px</span>
              </div>
              <div className="flex justify-between">
                <span>Height:</span>
                <span className="font-mono">{windowSize.height}px</span>
              </div>
              <div className="text-sm text-purple-600">
                Resize your window to see live updates!
              </div>
            </div>
          </div>
          
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-orange-900 mb-4">Mouse Position</h3>
            <div className="space-y-3 text-orange-800">
              <div className="flex justify-between">
                <span>X:</span>
                <span className="font-mono">{mousePosition.x}px</span>
              </div>
              <div className="flex justify-between">
                <span>Y:</span>
                <span className="font-mono">{mousePosition.y}px</span>
              </div>
              <div className="text-sm text-orange-600">
                Move your mouse around to see coordinates change!
              </div>
            </div>
          </div>
        </div>

        {/* Network Status */}
        <div className={`border-2 rounded-lg p-6 text-center transition-all duration-300 ${
          onlineStatus 
            ? 'bg-green-50 border-green-200' 
            : 'bg-red-50 border-red-200'
        }`}>
          <h3 className={`text-lg font-semibold mb-4 ${
            onlineStatus ? 'text-green-900' : 'text-red-900'
          }`}>
            Network Status
          </h3>
          <div className={`text-3xl font-bold ${
            onlineStatus ? 'text-green-600' : 'text-red-600'
          }`}>
            {onlineStatus ? '🟢 ONLINE' : '🔴 OFFLINE'}
          </div>
          <p className={`text-sm mt-2 ${
            onlineStatus ? 'text-green-700' : 'text-red-700'
          }`}>
            {onlineStatus 
              ? 'Your internet connection is active'
              : 'No internet connection detected'
            }
          </p>
        </div>

        {/* Effect Statistics */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">useEffect Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4 text-center border">
              <div className="text-2xl font-bold text-blue-600">{isRunning ? '1' : '0'}</div>
              <div className="text-sm text-gray-600">Active Intervals</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center border">
              <div className="text-2xl font-bold text-green-600">4</div>
              <div className="text-sm text-gray-600">Event Listeners</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center border">
              <div className="text-2xl font-bold text-purple-600">{timerSeconds}</div>
              <div className="text-sm text-gray-600">Timer Ticks</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center border">
              <div className="text-2xl font-bold text-orange-600">5</div>
              <div className="text-sm text-gray-600">useEffect Hooks</div>
            </div>
          </div>
        </div>

        {/* Code Examples */}
        <div className="bg-gray-900 text-green-400 rounded-lg p-6">
          <h4 className="text-white text-lg font-semibold mb-4">useEffect Examples:</h4>
          <pre className="text-sm overflow-x-auto">
            <code>{`import { useEffect, useState } from 'react';

// 1. Effect with no dependencies - runs after every render
useEffect(() => {
  console.log('Runs after every render');
});

// 2. Effect with empty dependency array - runs once on mount
useEffect(() => {
  console.log('Runs once on mount');
  
  // Cleanup function - runs on unmount
  return () => {
    console.log('Cleanup on unmount');
  };
}, []); // Empty dependency array

// 3. Effect with dependencies - runs when dependencies change
useEffect(() => {
  const timer = setInterval(() => {
    setTime(new Date());
  }, 1000);
  
  // Cleanup function - runs before next effect or on unmount
  return () => {
    clearInterval(timer);
  };
}, [isRunning]); // Runs when isRunning changes

// 4. Event listener effect
useEffect(() => {
  const handleResize = () => {
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight
    });
  };
  
  window.addEventListener('resize', handleResize);
  
  // Cleanup - remove event listener
  return () => {
    window.removeEventListener('resize', handleResize);
  };
}, []); // Run once on mount

// 5. Document title effect
useEffect(() => {
  document.title = \`Count: \${count}\`;
  
  // Optional cleanup
  return () => {
    document.title = 'Original Title';
  };
}, [count]); // Update when count changes

// 6. API call effect
useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await fetch('/api/data');
      const data = await response.json();
      setData(data);
    } catch (error) {
      setError(error);
    }
  };
  
  fetchData();
}, []); // Fetch once on mount

// 7. Multiple effects for different concerns
useEffect(() => {
  // Timer logic
}, [timerRunning]);

useEffect(() => {
  // Network status
}, []);

useEffect(() => {
  // Mouse tracking
}, []);`}</code>
          </pre>
        </div>

        {/* useEffect Patterns */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 mb-4">✅ useEffect Best Practices</h4>
            <ul className="space-y-2 text-green-800 text-sm">
              <li>• Always include cleanup functions for subscriptions/timers</li>
              <li>• Use dependency arrays correctly to avoid infinite loops</li>
              <li>• Separate concerns into multiple useEffect hooks</li>
              <li>• Include all used values from component scope in dependencies</li>
              <li>• Use ESLint plugin react-hooks/exhaustive-deps</li>
              <li>• Consider using useCallback/useMemo to stabilize dependencies</li>
            </ul>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h4 className="font-semibold text-yellow-900 mb-4">🎯 Common Use Cases</h4>
            <ul className="space-y-2 text-yellow-800 text-sm">
              <li>• Fetching data from APIs</li>
              <li>• Setting up subscriptions (WebSocket, event listeners)</li>
              <li>• Manually updating DOM elements</li>
              <li>• Timers and intervals</li>
              <li>• Cleanup operations</li>
              <li>• Document title updates</li>
              <li>• Focus management</li>
              <li>• Analytics tracking</li>
            </ul>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter18;