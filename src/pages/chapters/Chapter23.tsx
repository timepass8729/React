import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import ChapterLayout from '../../components/ChapterLayout';
import { X, Eye, Settings, Bell, MessageSquare } from 'lucide-react';

// Modal Component that renders using Portal
const Modal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}> = ({ isOpen, onClose, title, children, size = 'md' }) => {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-4xl'
  };

  return createPortal(
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className={`relative bg-white rounded-lg shadow-xl ${sizeClasses[size]} w-full transform transition-all`}>
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Content */}
          <div className="p-6">
            {children}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

// Toast Notification Component
const Toast: React.FC<{
  isVisible: boolean;
  onClose: () => void;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
}> = ({ isVisible, onClose, type, message }) => {
  if (!isVisible) return null;

  const typeStyles = {
    success: 'bg-green-500 text-white',
    error: 'bg-red-500 text-white',
    warning: 'bg-yellow-500 text-white',
    info: 'bg-blue-500 text-white'
  };

  const typeIcons = {
    success: '✓',
    error: '✗',
    warning: '⚠',
    info: 'i'
  };

  return createPortal(
    <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-right duration-300">
      <div className={`${typeStyles[type]} px-6 py-4 rounded-lg shadow-lg flex items-center space-x-3 min-w-[300px]`}>
        <span className="text-xl font-bold">{typeIcons[type]}</span>
        <span className="flex-1">{message}</span>
        <button
          onClick={onClose}
          className="text-white hover:text-gray-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>,
    document.body
  );
};

// Tooltip Component
const Tooltip: React.FC<{
  children: React.ReactNode;
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}> = ({ children, content, position = 'top' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const handleMouseEnter = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = position === 'top' ? rect.top : rect.bottom;
    
    setTooltipPosition({ x, y });
    setIsVisible(true);
  };

  const handleMouseLeave = () => {
    setIsVisible(false);
  };

  return (
    <>
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="inline-block"
      >
        {children}
      </div>
      
      {isVisible && createPortal(
        <div
          className="absolute z-50 px-2 py-1 text-sm text-white bg-gray-800 rounded pointer-events-none transform -translate-x-1/2"
          style={{
            left: tooltipPosition.x,
            top: position === 'top' ? tooltipPosition.y - 35 : tooltipPosition.y + 5,
          }}
        >
          {content}
          <div className={`absolute w-2 h-2 bg-gray-800 transform rotate-45 left-1/2 -translate-x-1/2 ${
            position === 'top' ? 'top-full -mt-1' : 'bottom-full -mb-1'
          }`} />
        </div>,
        document.body
      )}
    </>
  );
};

// Sidebar that renders in a portal
const Sidebar: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-40">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-80 bg-white shadow-xl transform transition-transform">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Settings Panel</h3>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <h4 className="font-medium text-gray-900">Preferences</h4>
            <div className="space-y-3">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span className="text-sm text-gray-700">Enable notifications</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm text-gray-700">Dark mode</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span className="text-sm text-gray-700">Auto-save</span>
              </label>
            </div>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-medium text-gray-900">Account</h4>
            <div className="space-y-2">
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">
                Edit Profile
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">
                Change Password
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded">
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

const Chapter23: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLargeModalOpen, setIsLargeModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [toastConfig, setToastConfig] = useState<{
    isVisible: boolean;
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
  }>({
    isVisible: false,
    type: 'success',
    message: ''
  });

  const showToast = (type: 'success' | 'error' | 'warning' | 'info', message: string) => {
    setToastConfig({ isVisible: true, type, message });
    setTimeout(() => {
      setToastConfig(prev => ({ ...prev, isVisible: false }));
    }, 3000);
  };

  return (
    <ChapterLayout
      chapterNumber={23}
      title="React Portals"
      description="Learn to render components outside their parent DOM hierarchy using ReactDOM.createPortal"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">React Portals</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Portals provide a way to render children into a DOM node outside of the parent component's DOM hierarchy. 
            Perfect for modals, tooltips, dropdowns, and overlays that need to break out of container constraints.
          </p>
        </div>

        {/* Portal Demonstration */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
          <h3 className="text-xl font-semibold text-blue-900 mb-6">Portal Examples</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Modal */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
            >
              <Eye className="w-5 h-5" />
              <span>Open Modal</span>
            </button>

            {/* Large Modal */}
            <button
              onClick={() => setIsLargeModalOpen(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Large Modal</span>
            </button>

            {/* Sidebar */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
            >
              <Settings className="w-5 h-5" />
              <span>Open Sidebar</span>
            </button>

            {/* Toast Notifications */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => showToast('success', 'Success! Operation completed.')}
                className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded text-sm transition-colors"
              >
                Success
              </button>
              <button
                onClick={() => showToast('error', 'Error! Something went wrong.')}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded text-sm transition-colors"
              >
                Error
              </button>
              <button
                onClick={() => showToast('warning', 'Warning! Please be careful.')}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded text-sm transition-colors"
              >
                Warning
              </button>
              <button
                onClick={() => showToast('info', 'Info: Here\'s some information.')}
                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded text-sm transition-colors"
              >
                Info
              </button>
            </div>
          </div>
        </div>

        {/* Tooltip Examples */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8">
          <h3 className="text-xl font-semibold text-yellow-900 mb-6">Tooltip Portals</h3>
          
          <div className="flex flex-wrap gap-4">
            <Tooltip content="This is a helpful tooltip!" position="top">
              <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                Hover for tooltip
              </button>
            </Tooltip>

            <Tooltip content="Tooltips can contain longer text and useful information about the element!" position="top">
              <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                Long tooltip
              </button>
            </Tooltip>

            <Tooltip content="Bottom positioned tooltip" position="bottom">
              <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                Bottom tooltip
              </button>
            </Tooltip>
          </div>

          <p className="text-yellow-700 text-sm mt-4">
            Tooltips are rendered using portals so they can appear above all other content, 
            regardless of the parent component's overflow or z-index.
          </p>
        </div>

        {/* Why Use Portals */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Why Use Portals?</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-800 mb-3">✅ Benefits:</h4>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Escape parent container's overflow: hidden</li>
                <li>• Avoid z-index stacking context issues</li>
                <li>• Render modals at document body level</li>
                <li>• Maintain React component tree hierarchy</li>
                <li>• Event bubbling works as expected</li>
                <li>• Clean separation of concerns</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-800 mb-3">🎯 Common Use Cases:</h4>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Modal dialogs and overlays</li>
                <li>• Tooltips and popovers</li>
                <li>• Dropdown menus</li>
                <li>• Toast notifications</li>
                <li>• Full-screen loaders</li>
                <li>• Context menus</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Code Examples */}
        <div className="bg-gray-900 text-green-400 rounded-lg p-6">
          <h4 className="text-white text-lg font-semibold mb-4">Portal Implementation:</h4>
          <pre className="text-sm overflow-x-auto">
            <code>{`import { createPortal } from 'react-dom';

// 1. Basic Modal Portal
const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
          <button onClick={onClose} className="float-right p-2">
            ×
          </button>
          {children}
        </div>
      </div>
    </div>,
    document.body // Render into document.body
  );
};

// 2. Toast Notification Portal
const Toast = ({ isVisible, message, type, onClose }) => {
  if (!isVisible) return null;

  return createPortal(
    <div className="fixed top-4 right-4 z-50">
      <div className={\`px-6 py-4 rounded-lg shadow-lg \${type === 'success' ? 'bg-green-500' : 'bg-red-500'} text-white\`}>
        {message}
        <button onClick={onClose} className="ml-4">×</button>
      </div>
    </div>,
    document.body
  );
};

// 3. Tooltip Portal
const Tooltip = ({ children, content }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseEnter = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPosition({ x: rect.left + rect.width / 2, y: rect.top });
    setIsVisible(true);
  };

  return (
    <>
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setIsVisible(false)}
      >
        {children}
      </div>
      
      {isVisible && createPortal(
        <div
          className="absolute z-50 px-2 py-1 text-sm bg-gray-800 text-white rounded"
          style={{ left: position.x, top: position.y - 35 }}
        >
          {content}
        </div>,
        document.body
      )}
    </>
  );
};

// 4. Usage in Component
const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  return (
    <div>
      <button onClick={() => setIsModalOpen(true)}>
        Open Modal
      </button>
      
      <button onClick={() => setShowToast(true)}>
        Show Toast
      </button>
      
      <Tooltip content="Helpful information!">
        <button>Hover me</button>
      </Tooltip>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>Modal Content</h2>
        <p>This modal is rendered outside the component tree!</p>
      </Modal>

      <Toast
        isVisible={showToast}
        message="Operation successful!"
        type="success"
        onClose={() => setShowToast(false)}
      />
    </div>
  );
};

// 5. Portal to Custom Container
const CustomPortal = ({ children, containerId = 'portal-root' }) => {
  const [container, setContainer] = useState(null);

  useEffect(() => {
    let element = document.getElementById(containerId);
    if (!element) {
      element = document.createElement('div');
      element.id = containerId;
      document.body.appendChild(element);
    }
    setContainer(element);
  }, [containerId]);

  return container ? createPortal(children, container) : null;
};`}</code>
          </pre>
        </div>

        {/* Best Practices */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 mb-4">✅ Portal Best Practices</h4>
            <ul className="space-y-2 text-green-800 text-sm">
              <li>• Always render portals to document.body or dedicated container</li>
              <li>• Use conditional rendering to prevent unnecessary DOM nodes</li>
              <li>• Handle escape key and backdrop clicks for modals</li>
              <li>• Manage focus properly for accessibility</li>
              <li>• Clean up event listeners on unmount</li>
              <li>• Consider using a portal manager for complex apps</li>
            </ul>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h4 className="font-semibold text-red-900 mb-4">⚠️ Common Pitfalls</h4>
            <ul className="space-y-2 text-red-800 text-sm">
              <li>• Forgetting to handle clicks outside the portal</li>
              <li>• Not managing z-index properly</li>
              <li>• Creating memory leaks with event listeners</li>
              <li>• Poor accessibility - missing ARIA attributes</li>
              <li>• Not handling keyboard navigation</li>
              <li>• Rendering too many portals at once</li>
            </ul>
          </div>
        </div>

        {/* Portal Components */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Example Modal"
          size="md"
        >
          <div className="space-y-4">
            <p className="text-gray-700">
              This modal is rendered using React Portals! Even though it's defined within this component, 
              it's actually rendered at the document body level.
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">Portal Benefits:</h4>
              <ul className="text-blue-800 text-sm space-y-1">
                <li>• Escapes parent container constraints</li>
                <li>• Proper z-index layering</li>
                <li>• Maintains React event system</li>
                <li>• Easy to style and position</li>
              </ul>
            </div>
            <div className="flex justify-end space-x-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  showToast('success', 'Action completed from modal!');
                  setIsModalOpen(false);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Confirm
              </button>
            </div>
          </div>
        </Modal>

        <Modal
          isOpen={isLargeModalOpen}
          onClose={() => setIsLargeModalOpen(false)}
          title="Large Modal with Portal"
          size="lg"
        >
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Portal Features</h4>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span>Renders outside parent DOM</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span>Maintains React component tree</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span>Event bubbling works correctly</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span>Perfect for overlays</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Use Cases</h4>
                <div className="space-y-3">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="font-medium text-gray-800 text-sm">Modals & Dialogs</div>
                    <div className="text-gray-600 text-xs">Full-screen overlays that need to escape containers</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="font-medium text-gray-800 text-sm">Tooltips & Popovers</div>
                    <div className="text-gray-600 text-xs">Contextual information that floats above content</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="font-medium text-gray-800 text-sm">Notifications</div>
                    <div className="text-gray-600 text-xs">Toast messages and alerts at the top level</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal>

        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <Toast
          isVisible={toastConfig.isVisible}
          type={toastConfig.type}
          message={toastConfig.message}
          onClose={() => setToastConfig(prev => ({ ...prev, isVisible: false }))}
        />
      </div>
    </ChapterLayout>
  );
};

export default Chapter23;