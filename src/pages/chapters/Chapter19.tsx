import React, { createContext, useContext, useState } from 'react';
import ChapterLayout from '../../components/ChapterLayout';
import { Sun, Moon, Palette, Settings, User, Bell } from 'lucide-react';

// Create Theme Context
interface ThemeContextType {
  theme: 'light' | 'dark';
  primaryColor: string;
  toggleTheme: () => void;
  setPrimaryColor: (color: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Create User Context
interface UserContextType {
  user: { name: string; preferences: { notifications: boolean; language: string } };
  updateUser: (updates: any) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Theme Provider Component
const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [primaryColor, setPrimaryColor] = useState('#3B82F6'); // blue-500

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, primaryColor, toggleTheme, setPrimaryColor }}>
      {children}
    </ThemeContext.Provider>
  );
};

// User Provider Component
const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState({
    name: 'John Doe',
    preferences: {
      notifications: true,
      language: 'English'
    }
  });

  const updateUser = (updates: any) => {
    setUser(prev => ({
      ...prev,
      ...updates,
      preferences: {
        ...prev.preferences,
        ...updates.preferences
      }
    }));
  };

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  );
};

// Custom hooks for consuming context
const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

// Header Component that consumes theme context
const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { user } = useUser();

  return (
    <div className={`p-6 rounded-lg border transition-all duration-300 ${
      theme === 'light' 
        ? 'bg-white border-gray-200' 
        : 'bg-gray-800 border-gray-600'
    }`}>
      <div className="flex justify-between items-center">
        <div>
          <h2 className={`text-xl font-bold ${
            theme === 'light' ? 'text-gray-900' : 'text-white'
          }`}>
            Welcome, {user.name}! 👋
          </h2>
          <p className={`${
            theme === 'light' ? 'text-gray-600' : 'text-gray-300'
          }`}>
            Current theme: {theme}
          </p>
        </div>
        
        <button
          onClick={toggleTheme}
          className={`p-3 rounded-lg transition-colors ${
            theme === 'light'
              ? 'bg-gray-100 hover:bg-gray-200 text-gray-800'
              : 'bg-gray-700 hover:bg-gray-600 text-white'
          }`}
        >
          {theme === 'light' ? <Moon className="w-6 h-6" /> : <Sun className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
};

// Settings Panel that consumes both contexts
const SettingsPanel: React.FC = () => {
  const { theme, primaryColor, setPrimaryColor } = useTheme();
  const { user, updateUser } = useUser();

  const colors = [
    { name: 'Blue', value: '#3B82F6' },
    { name: 'Green', value: '#10B981' },
    { name: 'Purple', value: '#8B5CF6' },
    { name: 'Red', value: '#EF4444' },
    { name: 'Orange', value: '#F97316' },
    { name: 'Pink', value: '#EC4899' }
  ];

  const languages = ['English', 'Spanish', 'French', 'German', 'Japanese'];

  return (
    <div className={`p-6 rounded-lg border transition-all duration-300 ${
      theme === 'light' 
        ? 'bg-white border-gray-200' 
        : 'bg-gray-800 border-gray-600'
    }`}>
      <h3 className={`text-lg font-semibold mb-6 flex items-center ${
        theme === 'light' ? 'text-gray-900' : 'text-white'
      }`}>
        <Settings className="w-5 h-5 mr-2" />
        Settings Panel
      </h3>

      <div className="space-y-6">
        {/* Color Picker */}
        <div>
          <label className={`block font-medium mb-3 ${
            theme === 'light' ? 'text-gray-700' : 'text-gray-300'
          }`}>
            Primary Color
          </label>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {colors.map(color => (
              <button
                key={color.name}
                onClick={() => setPrimaryColor(color.value)}
                className={`w-12 h-12 rounded-lg border-2 transition-all ${
                  primaryColor === color.value 
                    ? 'border-gray-900 scale-110' 
                    : 'border-gray-300 hover:scale-105'
                }`}
                style={{ backgroundColor: color.value }}
                title={color.name}
              />
            ))}
          </div>
          <p className={`text-sm mt-2 ${
            theme === 'light' ? 'text-gray-600' : 'text-gray-400'
          }`}>
            Selected: {colors.find(c => c.value === primaryColor)?.name || 'Custom'}
          </p>
        </div>

        {/* User Preferences */}
        <div>
          <label className={`block font-medium mb-3 ${
            theme === 'light' ? 'text-gray-700' : 'text-gray-300'
          }`}>
            User Name
          </label>
          <input
            type="text"
            value={user.name}
            onChange={(e) => updateUser({ name: e.target.value })}
            className={`w-full px-3 py-2 rounded-lg border transition-colors ${
              theme === 'light'
                ? 'border-gray-300 bg-white text-gray-900'
                : 'border-gray-600 bg-gray-700 text-white'
            }`}
          />
        </div>

        <div>
          <label className={`block font-medium mb-3 ${
            theme === 'light' ? 'text-gray-700' : 'text-gray-300'
          }`}>
            Language
          </label>
          <select
            value={user.preferences.language}
            onChange={(e) => updateUser({ preferences: { language: e.target.value } })}
            className={`w-full px-3 py-2 rounded-lg border transition-colors ${
              theme === 'light'
                ? 'border-gray-300 bg-white text-gray-900'
                : 'border-gray-600 bg-gray-700 text-white'
            }`}
          >
            {languages.map(lang => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between">
          <label className={`font-medium flex items-center ${
            theme === 'light' ? 'text-gray-700' : 'text-gray-300'
          }`}>
            <Bell className="w-5 h-5 mr-2" />
            Notifications
          </label>
          <input
            type="checkbox"
            checked={user.preferences.notifications}
            onChange={(e) => updateUser({ 
              preferences: { notifications: e.target.checked } 
            })}
            className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
};

// Content area that shows context values
const ContentArea: React.FC = () => {
  const { theme, primaryColor } = useTheme();
  const { user } = useUser();

  return (
    <div className={`p-6 rounded-lg border transition-all duration-300 ${
      theme === 'light' 
        ? 'bg-white border-gray-200' 
        : 'bg-gray-800 border-gray-600'
    }`}>
      <h3 className={`text-lg font-semibold mb-4 flex items-center ${
        theme === 'light' ? 'text-gray-900' : 'text-white'
      }`}>
        <User className="w-5 h-5 mr-2" />
        Context Values
      </h3>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h4 className={`font-medium mb-3 ${
            theme === 'light' ? 'text-gray-700' : 'text-gray-300'
          }`}>
            Theme Context:
          </h4>
          <div className={`p-4 rounded-lg font-mono text-sm ${
            theme === 'light' ? 'bg-gray-50' : 'bg-gray-700'
          }`}>
            <div className={theme === 'light' ? 'text-gray-800' : 'text-gray-200'}>
              <div>theme: <span style={{ color: primaryColor }}>"{theme}"</span></div>
              <div>primaryColor: <span style={{ color: primaryColor }}>"{primaryColor}"</span></div>
            </div>
          </div>
        </div>

        <div>
          <h4 className={`font-medium mb-3 ${
            theme === 'light' ? 'text-gray-700' : 'text-gray-300'
          }`}>
            User Context:
          </h4>
          <div className={`p-4 rounded-lg font-mono text-sm ${
            theme === 'light' ? 'bg-gray-50' : 'bg-gray-700'
          }`}>
            <div className={theme === 'light' ? 'text-gray-800' : 'text-gray-200'}>
              <div>name: <span style={{ color: primaryColor }}>"{user.name}"</span></div>
              <div>language: <span style={{ color: primaryColor }}>"{user.preferences.language}"</span></div>
              <div>notifications: <span style={{ color: primaryColor }}>{user.preferences.notifications.toString()}</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Sample styled element using primary color */}
      <div className="mt-6">
        <h4 className={`font-medium mb-3 ${
          theme === 'light' ? 'text-gray-700' : 'text-gray-300'
        }`}>
          Styled with Primary Color:
        </h4>
        <div 
          className="p-4 rounded-lg text-white font-semibold"
          style={{ backgroundColor: primaryColor }}
        >
          This element uses the primary color from context: {primaryColor}
        </div>
      </div>
    </div>
  );
};

// Main component that wraps everything with providers
const ContextDemo: React.FC = () => {
  return (
    <ThemeProvider>
      <UserProvider>
        <div className="space-y-6">
          <Header />
          <div className="grid lg:grid-cols-2 gap-6">
            <SettingsPanel />
            <ContentArea />
          </div>
        </div>
      </UserProvider>
    </ThemeProvider>
  );
};

const Chapter19: React.FC = () => {
  return (
    <ChapterLayout
      chapterNumber={19}
      title="React Hooks (useContext)"
      description="Master useContext for sharing state across components without prop drilling"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">useContext Hook</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            useContext allows you to share state across components without passing props down 
            through multiple levels (avoiding "prop drilling"). Perfect for themes, user settings, 
            and global application state.
          </p>
        </div>

        {/* Demo */}
        <ContextDemo />

        {/* Context Flow Diagram */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
            <Palette className="w-6 h-6 inline mr-2" />
            Context Data Flow
          </h3>
          
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold">
                ThemeProvider & UserProvider
              </div>
              <div className="text-sm text-gray-600 mt-2">
                Contexts wrap the entire component tree
              </div>
            </div>
            
            <div className="flex justify-center mb-6">
              <div className="w-px h-12 bg-gray-400"></div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg font-medium mb-3">
                  Header Component
                </div>
                <div className="text-sm text-gray-600">
                  Consumes: theme, user.name<br/>
                  Actions: toggleTheme()
                </div>
              </div>
              
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="bg-purple-100 text-purple-800 px-4 py-2 rounded-lg font-medium mb-3">
                  Settings Panel
                </div>
                <div className="text-sm text-gray-600">
                  Consumes: all context values<br/>
                  Actions: updates both contexts
                </div>
              </div>
              
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="bg-orange-100 text-orange-800 px-4 py-2 rounded-lg font-medium mb-3">
                  Content Area
                </div>
                <div className="text-sm text-gray-600">
                  Consumes: all context values<br/>
                  Actions: read-only display
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Code Examples */}
        <div className="bg-gray-900 text-green-400 rounded-lg p-6">
          <h4 className="text-white text-lg font-semibold mb-4">useContext Implementation:</h4>
          <pre className="text-sm overflow-x-auto">
            <code>{`// 1. Create Context
import { createContext, useContext, useState } from 'react';

interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 2. Create Provider Component
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 3. Create Custom Hook (recommended)
const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// 4. Consume Context in Components
const Header = () => {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <div className={\`header \${theme}\`}>
      <h1>Current theme: {theme}</h1>
      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
};

// 5. Wrap App with Provider
const App = () => {
  return (
    <ThemeProvider>
      <Header />
      <Main />
      <Footer />
    </ThemeProvider>
  );
};

// 6. Multiple Contexts
const UserProvider = ({ children }) => {
  const [user, setUser] = useState({ name: '', email: '' });
  
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

// Compose multiple providers
const App = () => {
  return (
    <ThemeProvider>
      <UserProvider>
        <Header />
        <Main />
      </UserProvider>
    </ThemeProvider>
  );
};

// 7. Complex Context with Reducer
const AppStateProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  
  return (
    <AppStateContext.Provider value={{ state, dispatch }}>
      {children}
    </AppStateContext.Provider>
  );
};`}</code>
          </pre>
        </div>

        {/* Best Practices */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 mb-4">✅ useContext Best Practices</h4>
            <ul className="space-y-2 text-green-800 text-sm">
              <li>• Create custom hooks for each context (useTheme, useUser)</li>
              <li>• Add error boundaries for undefined context usage</li>
              <li>• Keep context values stable to avoid unnecessary re-renders</li>
              <li>• Split large contexts into smaller, focused ones</li>
              <li>• Use TypeScript for better type safety</li>
              <li>• Consider performance implications of context changes</li>
            </ul>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h4 className="font-semibold text-yellow-900 mb-4">⚠️ When to Use Context</h4>
            <ul className="space-y-2 text-yellow-800 text-sm">
              <li>• Theme/styling information</li>
              <li>• User authentication data</li>
              <li>• Application settings/preferences</li>
              <li>• Localization/language data</li>
              <li>• Data that many components need</li>
              <li>• Avoiding deep prop drilling (3+ levels)</li>
            </ul>
          </div>
        </div>

        {/* Performance Considerations */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h4 className="font-semibold text-red-900 mb-4">🚨 Performance Considerations</h4>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-red-800">
            <div>
              <h5 className="font-medium mb-2">Potential Issues:</h5>
              <ul className="space-y-1">
                <li>• All consumers re-render when context value changes</li>
                <li>• Creating new objects in render causes unnecessary updates</li>
                <li>• Large context values can impact performance</li>
                <li>• Context changes are synchronous</li>
              </ul>
            </div>
            <div>
              <h5 className="font-medium mb-2">Solutions:</h5>
              <ul className="space-y-1">
                <li>• Use useMemo/useCallback to stabilize values</li>
                <li>• Split contexts by update frequency</li>
                <li>• Use React.memo for expensive child components</li>
                <li>• Consider state management libraries for complex apps</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter19;