import React, { useState, useRef } from 'react';
import ChapterLayout from '../../components/ChapterLayout';

const Chapter11: React.FC = () => {
  // Controlled component state
  const [controlledName, setControlledName] = useState('');
  const [controlledEmail, setControlledEmail] = useState('');
  const [controlledMessage, setControlledMessage] = useState('');
  
  // Uncontrolled component refs
  const uncontrolledNameRef = useRef<HTMLInputElement>(null);
  const uncontrolledEmailRef = useRef<HTMLInputElement>(null);
  const uncontrolledMessageRef = useRef<HTMLTextAreaElement>(null);

  const [submissions, setSubmissions] = useState<any[]>([]);

  const handleControlledSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const submission = {
      type: 'Controlled',
      name: controlledName,
      email: controlledEmail,
      message: controlledMessage,
      timestamp: new Date().toLocaleTimeString()
    };
    setSubmissions(prev => [...prev, submission]);
    setControlledName('');
    setControlledEmail('');
    setControlledMessage('');
  };

  const handleUncontrolledSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const submission = {
      type: 'Uncontrolled',
      name: uncontrolledNameRef.current?.value || '',
      email: uncontrolledEmailRef.current?.value || '',
      message: uncontrolledMessageRef.current?.value || '',
      timestamp: new Date().toLocaleTimeString()
    };
    setSubmissions(prev => [...prev, submission]);
    
    // Reset form
    if (uncontrolledNameRef.current) uncontrolledNameRef.current.value = '';
    if (uncontrolledEmailRef.current) uncontrolledEmailRef.current.value = '';
    if (uncontrolledMessageRef.current) uncontrolledMessageRef.current.value = '';
  };

  return (
    <ChapterLayout
      chapterNumber={11}
      title="React Forms (Controlled + Uncontrolled)"
      description="Understanding the difference between controlled and uncontrolled form inputs"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Controlled vs Uncontrolled Forms</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto text-left">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">🎛️ Controlled Components</h3>
              <p className="text-blue-800 text-sm mb-3">
                Form input values are controlled by React state. React is the "single source of truth."
              </p>
              <ul className="text-blue-700 text-xs space-y-1">
                <li>• Input value comes from state</li>
                <li>• onChange updates state</li>
                <li>• More predictable and testable</li>
                <li>• Can validate on every keystroke</li>
              </ul>
            </div>
            
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-orange-900 mb-3">🎯 Uncontrolled Components</h3>
              <p className="text-orange-800 text-sm mb-3">
                Form inputs manage their own state. Access values via refs when needed.
              </p>
              <ul className="text-orange-700 text-xs space-y-1">
                <li>• Input manages its own value</li>
                <li>• Access via ref when needed</li>
                <li>• Less code for simple forms</li>
                <li>• Similar to traditional HTML forms</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Forms Side by Side */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Controlled Form */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              🎛️ Controlled Form
            </h3>
            
            <form onSubmit={handleControlledSubmit} className="space-y-4">
              <div>
                <label className="block text-blue-800 font-medium mb-2">
                  Name: ({controlledName.length} characters)
                </label>
                <input
                  type="text"
                  value={controlledName}
                  onChange={(e) => setControlledName(e.target.value)}
                  className="w-full border border-blue-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your name..."
                />
              </div>

              <div>
                <label className="block text-blue-800 font-medium mb-2">
                  Email: ({controlledEmail.length} characters)
                </label>
                <input
                  type="email"
                  value={controlledEmail}
                  onChange={(e) => setControlledEmail(e.target.value)}
                  className="w-full border border-blue-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your email..."
                />
              </div>

              <div>
                <label className="block text-blue-800 font-medium mb-2">
                  Message: ({controlledMessage.length} characters)
                </label>
                <textarea
                  value={controlledMessage}
                  onChange={(e) => setControlledMessage(e.target.value)}
                  rows={3}
                  className="w-full border border-blue-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your message..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Submit Controlled Form
              </button>
            </form>

            <div className="mt-4 text-xs text-blue-700 bg-blue-100 rounded p-3">
              <strong>Real-time values:</strong><br/>
              Name: "{controlledName}"<br/>
              Email: "{controlledEmail}"<br/>
              Message: "{controlledMessage}"
            </div>
          </div>

          {/* Uncontrolled Form */}
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-orange-900 mb-4">
              🎯 Uncontrolled Form
            </h3>
            
            <form onSubmit={handleUncontrolledSubmit} className="space-y-4">
              <div>
                <label className="block text-orange-800 font-medium mb-2">
                  Name:
                </label>
                <input
                  type="text"
                  ref={uncontrolledNameRef}
                  className="w-full border border-orange-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Enter your name..."
                />
              </div>

              <div>
                <label className="block text-orange-800 font-medium mb-2">
                  Email:
                </label>
                <input
                  type="email"
                  ref={uncontrolledEmailRef}
                  className="w-full border border-orange-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Enter your email..."
                />
              </div>

              <div>
                <label className="block text-orange-800 font-medium mb-2">
                  Message:
                </label>
                <textarea
                  ref={uncontrolledMessageRef}
                  rows={3}
                  className="w-full border border-orange-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Enter your message..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Submit Uncontrolled Form
              </button>
            </form>

            <div className="mt-4 text-xs text-orange-700 bg-orange-100 rounded p-3">
              <strong>Note:</strong> Values are accessed via refs only on form submission.
              No real-time updates displayed.
            </div>
          </div>
        </div>

        {/* Submissions History */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">📋 Form Submissions</h3>
          
          {submissions.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No submissions yet. Try submitting one of the forms above!</p>
          ) : (
            <div className="space-y-3">
              {submissions.map((submission, index) => (
                <div 
                  key={index}
                  className={`p-4 rounded-lg border ${
                    submission.type === 'Controlled' 
                      ? 'bg-blue-50 border-blue-200' 
                      : 'bg-orange-50 border-orange-200'
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className={`font-semibold ${
                      submission.type === 'Controlled' ? 'text-blue-900' : 'text-orange-900'
                    }`}>
                      {submission.type} Form Submission
                    </span>
                    <span className="text-sm text-gray-600">{submission.timestamp}</span>
                  </div>
                  <div className="text-sm text-gray-700">
                    <p><strong>Name:</strong> {submission.name}</p>
                    <p><strong>Email:</strong> {submission.email}</p>
                    <p><strong>Message:</strong> {submission.message}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {submissions.length > 0 && (
            <button
              onClick={() => setSubmissions([])}
              className="mt-4 text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1 rounded transition-colors"
            >
              Clear All Submissions
            </button>
          )}
        </div>

        {/* Code Examples */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-900 text-green-400 rounded-lg p-4">
            <h4 className="text-white text-sm font-semibold mb-3">Controlled Component:</h4>
            <pre className="text-xs overflow-x-auto">
              <code>{`const ControlledForm = () => {
  const [name, setName] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Name:', name);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
};`}</code>
            </pre>
          </div>
          
          <div className="bg-gray-900 text-green-400 rounded-lg p-4">
            <h4 className="text-white text-sm font-semibold mb-3">Uncontrolled Component:</h4>
            <pre className="text-xs overflow-x-auto">
              <code>{`const UncontrolledForm = () => {
  const nameRef = useRef();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Name:', nameRef.current.value);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input ref={nameRef} />
      <button type="submit">Submit</button>
    </form>
  );
};`}</code>
            </pre>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter11;