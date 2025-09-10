import React, { useRef, useState, useEffect } from 'react';
import ChapterLayout from '../../components/ChapterLayout';
import { Focus, Camera, Play, Pause, RotateCcw } from 'lucide-react';

const Chapter21: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<number>(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const [inputValue, setInputValue] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [renderCount, setRenderCount] = useState(0);
  const [displayCount, setDisplayCount] = useState(0);

  // Force re-render to show that countRef persists
  const forceUpdate = () => setRenderCount(prev => prev + 1);

  // Focus input
  const focusInput = () => {
    inputRef.current?.focus();
  };

  // Clear input
  const clearInput = () => {
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.focus();
    }
    setInputValue('');
  };

  // Scroll to element
  const scrollToElement = () => {
    scrollRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'center'
    });
  };

  // Video controls
  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Canvas drawing
  const drawOnCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw random circles
        for (let i = 0; i < 5; i++) {
          ctx.beginPath();
          ctx.arc(
            Math.random() * canvas.width,
            Math.random() * canvas.height,
            Math.random() * 30 + 10,
            0,
            2 * Math.PI
          );
          ctx.fillStyle = `hsl(${Math.random() * 360}, 70%, 60%)`;
          ctx.fill();
        }
      }
    }
  };

  // Persistent counter (doesn't cause re-renders)
  const incrementPersistentCounter = () => {
    countRef.current += 1;
    setDisplayCount(countRef.current);
  };

  const resetPersistentCounter = () => {
    countRef.current = 0;
    setDisplayCount(0);
  };

  // Timer with useRef
  const startTimer = () => {
    if (intervalRef.current) return;
    
    intervalRef.current = setInterval(() => {
      countRef.current += 1;
      setDisplayCount(countRef.current);
    }, 1000);
  };

  const stopTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const resetTimer = () => {
    stopTimer();
    countRef.current = 0;
    setDisplayCount(0);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <ChapterLayout
      chapterNumber={21}
      title="React Hooks (useRef)"
      description="Master useRef for DOM access, persistent values, and mutable references"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">useRef Hook</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            useRef returns a mutable ref object with a .current property. Unlike state, 
            updating a ref doesn't trigger re-renders. Perfect for DOM access, storing mutable values, 
            and keeping references across renders.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{renderCount}</div>
            <div className="text-sm text-gray-600">Render Count</div>
          </div>
          <div className="bg-green-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{displayCount}</div>
            <div className="text-sm text-gray-600">Persistent Count</div>
          </div>
          <div className="bg-purple-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{inputValue.length}</div>
            <div className="text-sm text-gray-600">Input Length</div>
          </div>
          <div className="bg-orange-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">{isPlaying ? '1' : '0'}</div>
            <div className="text-sm text-gray-600">Video Playing</div>
          </div>
        </div>

        {/* DOM Reference Examples */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
          <h3 className="text-xl font-semibold text-blue-900 mb-6 flex items-center">
            <Focus className="w-6 h-6 mr-2" />
            DOM References
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Input Focus */}
            <div>
              <h4 className="font-medium text-blue-800 mb-4">Input Focus Control</h4>
              <div className="space-y-4">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="w-full border border-blue-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Type something..."
                />
                
                <div className="flex space-x-2">
                  <button
                    onClick={focusInput}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                  >
                    <Focus className="w-4 h-4" />
                    <span>Focus Input</span>
                  </button>
                  
                  <button
                    onClick={clearInput}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    Clear & Focus
                  </button>
                </div>
                
                <div className="text-sm text-blue-700 bg-blue-100 rounded p-3">
                  Value: "{inputValue}"
                </div>
              </div>
            </div>

            {/* Canvas Drawing */}
            <div>
              <h4 className="font-medium text-blue-800 mb-4">Canvas Reference</h4>
              <canvas
                ref={canvasRef}
                width={300}
                height={200}
                className="border border-blue-300 rounded-lg bg-white mb-4"
              />
              <button
                onClick={drawOnCanvas}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Draw Random Circles
              </button>
            </div>
          </div>
        </div>

        {/* Persistent Values */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-8">
          <h3 className="text-xl font-semibold text-green-900 mb-6">
            Persistent Values (No Re-renders)
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Manual Counter */}
            <div>
              <h4 className="font-medium text-green-800 mb-4">Manual Counter</h4>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-4">
                  {displayCount}
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={incrementPersistentCounter}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    +1 (No Re-render)
                  </button>
                  <button
                    onClick={resetPersistentCounter}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    Reset
                  </button>
                </div>
                <p className="text-sm text-green-700 mt-2">
                  This counter updates without causing component re-renders
                </p>
              </div>
            </div>

            {/* Timer */}
            <div>
              <h4 className="font-medium text-green-800 mb-4">Timer with useRef</h4>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-4">
                  {displayCount}s
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={startTimer}
                    disabled={intervalRef.current !== null}
                    className="flex items-center justify-center space-x-1 bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    <Play className="w-4 h-4" />
                    <span>Start</span>
                  </button>
                  <button
                    onClick={stopTimer}
                    className="flex items-center justify-center space-x-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    <Pause className="w-4 h-4" />
                    <span>Stop</span>
                  </button>
                  <button
                    onClick={resetTimer}
                    className="flex items-center justify-center space-x-1 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Control */}
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-8">
          <h3 className="text-xl font-semibold text-purple-900 mb-6">Scroll Control</h3>
          
          <button
            onClick={scrollToElement}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors mb-6"
          >
            Scroll to Target Element
          </button>
          
          {/* Spacer content */}
          <div className="space-y-4">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="bg-white p-4 rounded border">
                <p>This is content block #{i + 1}. Scroll down to see more...</p>
              </div>
            ))}
          </div>
          
          {/* Target element */}
          <div 
            ref={scrollRef}
            className="bg-purple-200 border-2 border-purple-400 rounded-lg p-6 mt-8 text-center"
          >
            <h4 className="text-xl font-bold text-purple-900 mb-2">🎯 Target Element!</h4>
            <p className="text-purple-800">This element was scrolled into view using useRef!</p>
          </div>
          
          {/* More spacer content */}
          <div className="space-y-4 mt-8">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="bg-white p-4 rounded border">
                <p>Additional content block #{i + 1}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Force Re-render Demo */}
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-orange-900 mb-4">Re-render Demonstration</h3>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-orange-800">
                Component has rendered <span className="font-bold">{renderCount}</span> times.
                The persistent counter value persists across renders: <span className="font-bold">{countRef.current}</span>
              </p>
            </div>
            <button
              onClick={forceUpdate}
              className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Force Re-render
            </button>
          </div>
        </div>

        {/* Code Examples */}
        <div className="bg-gray-900 text-green-400 rounded-lg p-6">
          <h4 className="text-white text-lg font-semibold mb-4">useRef Examples:</h4>
          <pre className="text-sm overflow-x-auto">
            <code>{`import { useRef, useEffect } from 'react';

// 1. DOM Reference
const FocusInput = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  
  const focusInput = () => {
    inputRef.current?.focus();
  };
  
  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
};

// 2. Persistent Values (doesn't cause re-renders)
const PersistentCounter = () => {
  const countRef = useRef(0);
  const [displayCount, setDisplayCount] = useState(0);
  
  const increment = () => {
    countRef.current += 1;
    setDisplayCount(countRef.current); // Only this causes re-render
  };
  
  return (
    <div>
      <p>Count: {displayCount}</p>
      <button onClick={increment}>+1</button>
    </div>
  );
};

// 3. Storing Interval/Timeout IDs
const Timer = () => {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [seconds, setSeconds] = useState(0);
  
  const startTimer = () => {
    if (intervalRef.current) return; // Already running
    
    intervalRef.current = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
  };
  
  const stopTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);
  
  return (
    <div>
      <p>{seconds}s</p>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </div>
  );
};

// 4. Previous Value Storage
const PreviousValue = ({ value }) => {
  const prevValueRef = useRef();
  
  useEffect(() => {
    prevValueRef.current = value;
  });
  
  const prevValue = prevValueRef.current;
  
  return (
    <div>
      <p>Current: {value}</p>
      <p>Previous: {prevValue}</p>
    </div>
  );
};

// 5. Canvas Drawing
const CanvasDrawing = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const draw = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = 'red';
        ctx.fillRect(10, 10, 50, 50);
      }
    }
  };
  
  return (
    <div>
      <canvas ref={canvasRef} width={300} height={200} />
      <button onClick={draw}>Draw</button>
    </div>
  );
};`}</code>
          </pre>
        </div>

        {/* Best Practices */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 mb-4">✅ useRef Best Practices</h4>
            <ul className="space-y-2 text-green-800 text-sm">
              <li>• Use for DOM element references and focus management</li>
              <li>• Store mutable values that don't need to trigger re-renders</li>
              <li>• Keep interval/timeout IDs for cleanup</li>
              <li>• Store previous values between renders</li>
              <li>• Access DOM APIs (scroll, canvas, etc.)</li>
              <li>• Always check if ref.current exists before using</li>
            </ul>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h4 className="font-semibold text-red-900 mb-4">❌ Common Mistakes</h4>
            <ul className="space-y-2 text-red-800 text-sm">
              <li>• Don't read/write ref.current during rendering</li>
              <li>• Don't use refs for state that should trigger re-renders</li>
              <li>• Don't forget to clean up intervals/timeouts</li>
              <li>• Don't mutate ref.current in useEffect dependencies</li>
              <li>• Avoid passing refs to child components unnecessarily</li>
              <li>• Don't use refs as a replacement for proper state management</li>
            </ul>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter21;