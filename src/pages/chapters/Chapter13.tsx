import React, { useState } from 'react';
import ChapterLayout from '../../components/ChapterLayout';
import { User, Lock, LogIn, LogOut, Settings, Bell } from 'lucide-react';

const Chapter13: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<'admin' | 'user' | 'guest'>('guest');
  const [showNotifications, setShowNotifications] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const currentUser = {
    name: 'John Doe',
    email: 'john@example.com',
    avatar: '👤',
    role: userType
  };

  const notifications = [
    'Welcome back!',
    'You have 3 new messages',
    'Your profile is 80% complete'
  ];

  const toggleLogin = () => {
    setIsLoggedIn(!isLoggedIn);
    if (!isLoggedIn) {
      setUserType('user');
    } else {
      setUserType('guest');
    }
  };

  return (
    <ChapterLayout
      chapterNumber={13}
      title="React Conditional Rendering"
      description="Toggle between different UI states based on conditions like login status"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Conditional Rendering Demo</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            See how React components can show different content based on state, 
            props, and other conditions using JavaScript expressions.
          </p>
        </div>

        {/* Controls */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Demo Controls</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={toggleLogin}
              className={`flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-colors ${
                isLoggedIn
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              {isLoggedIn ? <LogOut className="w-5 h-5" /> : <LogIn className="w-5 h-5" />}
              <span>{isLoggedIn ? 'Logout' : 'Login'}</span>
            </button>

            <select
              value={userType}
              onChange={(e) => setUserType(e.target.value as 'admin' | 'user' | 'guest')}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
              disabled={!isLoggedIn}
            >
              <option value="guest">Guest</option>
              <option value="user">Regular User</option>
              <option value="admin">Admin</option>
            </select>

            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className={`flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-colors ${
                showNotifications
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-gray-600 hover:bg-gray-700 text-white'
              }`}
            >
              <Bell className="w-5 h-5" />
              <span>{showNotifications ? 'Hide' : 'Show'} Notifications</span>
            </button>

            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="flex items-center justify-center space-x-2 px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
            >
              <span>{theme === 'light' ? '🌙' : '☀️'}</span>
              <span>{theme === 'light' ? 'Dark' : 'Light'} Theme</span>
            </button>
          </div>
        </div>

        {/* Main UI - Conditional Rendering */}
        <div className={`rounded-lg border-2 p-8 transition-all duration-300 ${
          theme === 'light' 
            ? 'bg-white border-gray-200' 
            : 'bg-gray-800 border-gray-600 text-white'
        }`}>
          
          {/* Header - Always visible but content changes */}
          <div className="flex justify-between items-center mb-6">
            <h3 className={`text-2xl font-bold ${
              theme === 'light' ? 'text-gray-900' : 'text-white'
            }`}>
              My Application
            </h3>
            
            {/* User Status Indicator */}
            <div className="flex items-center space-x-3">
              <span className={`text-sm ${
                theme === 'light' ? 'text-gray-600' : 'text-gray-300'
              }`}>
                Status: 
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                isLoggedIn
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {isLoggedIn ? 'Online' : 'Offline'}
              </span>
            </div>
          </div>

          {/* Conditional Content Based on Login Status */}
          {isLoggedIn ? (
            // Logged In View
            <div className="space-y-6">
              {/* Welcome Message */}
              <div className={`p-6 rounded-lg ${
                theme === 'light' ? 'bg-green-50 border border-green-200' : 'bg-green-900 border border-green-700'
              }`}>
                <div className="flex items-center space-x-4">
                  <div className="text-4xl">{currentUser.avatar}</div>
                  <div>
                    <h4 className={`text-lg font-semibold ${
                      theme === 'light' ? 'text-green-900' : 'text-green-100'
                    }`}>
                      Welcome back, {currentUser.name}!
                    </h4>
                    <p className={`${
                      theme === 'light' ? 'text-green-700' : 'text-green-300'
                    }`}>
                      {currentUser.email} • Role: {currentUser.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Conditional Notifications */}
              {showNotifications && (
                <div className={`p-4 rounded-lg ${
                  theme === 'light' ? 'bg-blue-50 border border-blue-200' : 'bg-blue-900 border border-blue-700'
                }`}>
                  <h5 className={`font-semibold mb-3 flex items-center ${
                    theme === 'light' ? 'text-blue-900' : 'text-blue-100'
                  }`}>
                    <Bell className="w-5 h-5 mr-2" />
                    Notifications
                  </h5>
                  <div className="space-y-2">
                    {notifications.map((notification, index) => (
                      <div
                        key={index}
                        className={`p-2 rounded text-sm ${
                          theme === 'light' ? 'bg-white text-blue-800' : 'bg-blue-800 text-blue-100'
                        }`}
                      >
                        {notification}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Role-based Content */}
              {userType === 'admin' && (
                <div className={`p-4 rounded-lg ${
                  theme === 'light' ? 'bg-purple-50 border border-purple-200' : 'bg-purple-900 border border-purple-700'
                }`}>
                  <h5 className={`font-semibold mb-3 flex items-center ${
                    theme === 'light' ? 'text-purple-900' : 'text-purple-100'
                  }`}>
                    <Settings className="w-5 h-5 mr-2" />
                    Admin Panel
                  </h5>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <button className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded text-sm transition-colors">
                      Manage Users
                    </button>
                    <button className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded text-sm transition-colors">
                      System Settings
                    </button>
                    <button className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded text-sm transition-colors">
                      View Reports
                    </button>
                    <button className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded text-sm transition-colors">
                      Audit Logs
                    </button>
                  </div>
                </div>
              )}

              {userType === 'user' && (
                <div className={`p-4 rounded-lg ${
                  theme === 'light' ? 'bg-orange-50 border border-orange-200' : 'bg-orange-900 border border-orange-700'
                }`}>
                  <h5 className={`font-semibold mb-3 flex items-center ${
                    theme === 'light' ? 'text-orange-900' : 'text-orange-100'
                  }`}>
                    <User className="w-5 h-5 mr-2" />
                    User Dashboard
                  </h5>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <button className="bg-orange-600 hover:bg-orange-700 text-white px-3 py-2 rounded text-sm transition-colors">
                      My Profile
                    </button>
                    <button className="bg-orange-600 hover:bg-orange-700 text-white px-3 py-2 rounded text-sm transition-colors">
                      My Orders
                    </button>
                    <button className="bg-orange-600 hover:bg-orange-700 text-white px-3 py-2 rounded text-sm transition-colors">
                      Settings
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            // Logged Out View
            <div className="text-center space-y-6">
              <div className={`p-8 rounded-lg ${
                theme === 'light' ? 'bg-gray-50 border border-gray-200' : 'bg-gray-700 border border-gray-600'
              }`}>
                <Lock className={`w-16 h-16 mx-auto mb-4 ${
                  theme === 'light' ? 'text-gray-400' : 'text-gray-500'
                }`} />
                <h4 className={`text-xl font-semibold mb-2 ${
                  theme === 'light' ? 'text-gray-900' : 'text-white'
                }`}>
                  Please Log In
                </h4>
                <p className={`mb-6 ${
                  theme === 'light' ? 'text-gray-600' : 'text-gray-300'
                }`}>
                  You need to log in to access your dashboard and personal content.
                </p>
                <button
                  onClick={toggleLogin}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center space-x-2"
                >
                  <LogIn className="w-5 h-5" />
                  <span>Login to Continue</span>
                </button>
              </div>
              
              {/* Public Content - Always visible */}
              <div className={`p-6 rounded-lg ${
                theme === 'light' ? 'bg-blue-50 border border-blue-200' : 'bg-blue-900 border border-blue-700'
              }`}>
                <h5 className={`font-semibold mb-3 ${
                  theme === 'light' ? 'text-blue-900' : 'text-blue-100'
                }`}>
                  Public Information
                </h5>
                <p className={`${
                  theme === 'light' ? 'text-blue-700' : 'text-blue-300'
                }`}>
                  This content is visible to everyone, regardless of login status.
                  Create an account to access personalized features!
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Code Examples */}
        <div className="bg-gray-900 text-green-400 rounded-lg p-6">
          <h4 className="text-white text-lg font-semibold mb-4">Conditional Rendering Examples:</h4>
          <pre className="text-sm overflow-x-auto">
            <code>{`// Basic conditional rendering
{isLoggedIn ? (
  <WelcomeUser user={currentUser} />
) : (
  <LoginPrompt />
)}

// Conditional rendering with &&
{showNotifications && <NotificationPanel />}

// Multiple conditions
{userType === 'admin' && <AdminPanel />}
{userType === 'user' && <UserDashboard />}

// Inline conditional classes
<div className={\`\${theme === 'light' ? 'bg-white' : 'bg-gray-800'}\`}>

// Complex conditional logic
{isLoggedIn ? (
  <div>
    <h1>Welcome back!</h1>
    {userType === 'admin' ? (
      <AdminControls />
    ) : (
      <UserControls />
    )}
    {showNotifications && <Notifications />}
  </div>
) : (
  <LoginForm />
)}`}</code>
          </pre>
        </div>

        {/* Conditional Rendering Patterns */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 mb-3">✅ Ternary Operator</h4>
            <p className="text-green-800 text-sm mb-2">
              <code>condition ? ComponentA : ComponentB</code>
            </p>
            <p className="text-green-700 text-xs">
              Best for choosing between two alternatives
            </p>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-semibold text-blue-900 mb-3">⚡ Logical AND</h4>
            <p className="text-blue-800 text-sm mb-2">
              <code>condition && {`<Component />`}</code>
            </p>
            <p className="text-blue-700 text-xs">
              Best for showing/hiding components conditionally
            </p>
          </div>
          
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
            <h4 className="font-semibold text-purple-900 mb-3">🔧 Switch/Case Logic</h4>
            <p className="text-purple-800 text-sm mb-2">
              Multiple conditions with different outcomes
            </p>
            <p className="text-purple-700 text-xs">
              Best for role-based or status-based rendering
            </p>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter13;