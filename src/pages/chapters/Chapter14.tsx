import React, { useState } from 'react';
import ChapterLayout from '../../components/ChapterLayout';
import { Plus, Trash2, Edit2, Check, X } from 'lucide-react';

interface Item {
  id: string;
  name: string;
  category: string;
  emoji: string;
}

const Chapter14: React.FC = () => {
  const [items, setItems] = useState<Item[]>([
    { id: '1', name: 'Apple', category: 'Fruits', emoji: '🍎' },
    { id: '2', name: 'Banana', category: 'Fruits', emoji: '🍌' },
    { id: '3', name: 'Orange', category: 'Fruits', emoji: '🍊' },
    { id: '4', name: 'Carrot', category: 'Vegetables', emoji: '🥕' },
    { id: '5', name: 'Broccoli', category: 'Vegetables', emoji: '🥦' },
    { id: '6', name: 'Tomato', category: 'Vegetables', emoji: '🍅' }
  ]);

  const [newItem, setNewItem] = useState({ name: '', category: 'Fruits', emoji: '🍎' });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  const categories = ['Fruits', 'Vegetables', 'Grains', 'Dairy', 'Proteins'];
  const emojis = {
    Fruits: ['🍎', '🍌', '🍊', '🍇', '🍓', '🥝', '🍍', '🥭'],
    Vegetables: ['🥕', '🥦', '🍅', '🥒', '🌶️', '🥬', '🧄', '🧅'],
    Grains: ['🍞', '🥖', '🥨', '🥯', '🍚', '🍝', '🥣', '🌾'],
    Dairy: ['🥛', '🧀', '🧈', '🥛', '🍦', '🧊'],
    Proteins: ['🥚', '🍗', '🥩', '🐟', '🦐', '🥜']
  };

  const addItem = () => {
    if (newItem.name.trim()) {
      const item: Item = {
        id: Date.now().toString(),
        name: newItem.name,
        category: newItem.category,
        emoji: newItem.emoji
      };
      setItems([...items, item]);
      setNewItem({ name: '', category: 'Fruits', emoji: '🍎' });
    }
  };

  const deleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const startEdit = (item: Item) => {
    setEditingId(item.id);
    setEditingItem({ ...item });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingItem(null);
  };

  const saveEdit = () => {
    if (editingItem) {
      setItems(items.map(item => 
        item.id === editingId ? editingItem : item
      ));
      setEditingId(null);
      setEditingItem(null);
    }
  };

  const groupedItems = items.reduce((groups, item) => {
    const category = item.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(item);
    return groups;
  }, {} as Record<string, Item[]>);

  return (
    <ChapterLayout
      chapterNumber={14}
      title="Lists, Keys and Fragments"
      description="Rendering lists of data with unique keys and React Fragments"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Lists, Keys & Fragments</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Learn how to render lists efficiently with unique keys and use React Fragments 
            to group elements without extra DOM nodes.
          </p>
        </div>

        {/* Add New Item */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">Add New Item</h3>
          
          <div className="grid md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-blue-800 font-medium mb-2">Name</label>
              <input
                type="text"
                value={newItem.name}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                className="w-full border border-blue-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter item name"
              />
            </div>
            
            <div>
              <label className="block text-blue-800 font-medium mb-2">Category</label>
              <select
                value={newItem.category}
                onChange={(e) => setNewItem({ 
                  ...newItem, 
                  category: e.target.value,
                  emoji: emojis[e.target.value as keyof typeof emojis][0] 
                })}
                className="w-full border border-blue-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-blue-800 font-medium mb-2">Emoji</label>
              <select
                value={newItem.emoji}
                onChange={(e) => setNewItem({ ...newItem, emoji: e.target.value })}
                className="w-full border border-blue-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {emojis[newItem.category as keyof typeof emojis].map(emoji => (
                  <option key={emoji} value={emoji}>
                    {emoji}
                  </option>
                ))}
              </select>
            </div>
            
            <button
              onClick={addItem}
              disabled={!newItem.name.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Item</span>
            </button>
          </div>
        </div>

        {/* Items List */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold text-gray-900">
              Items List ({items.length} items)
            </h3>
            <div className="text-sm text-gray-600">
              Each item has a unique key: item.id
            </div>
          </div>

          {/* Grouped by Category */}
          {Object.entries(groupedItems).map(([category, categoryItems]) => (
            <React.Fragment key={category}>
              <div className="bg-gray-100 rounded-lg p-4">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <span className="mr-2">{emojis[category as keyof typeof emojis][0]}</span>
                  {category} ({categoryItems.length})
                </h4>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categoryItems.map((item) => (
                    <div key={item.id} className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
                      {editingId === item.id ? (
                        // Edit Mode
                        <div className="space-y-3">
                          <input
                            type="text"
                            value={editingItem?.name || ''}
                            onChange={(e) => setEditingItem(editingItem ? { ...editingItem, name: e.target.value } : null)}
                            className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                          />
                          <select
                            value={editingItem?.emoji || ''}
                            onChange={(e) => setEditingItem(editingItem ? { ...editingItem, emoji: e.target.value } : null)}
                            className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                          >
                            {emojis[item.category as keyof typeof emojis].map(emoji => (
                              <option key={emoji} value={emoji}>{emoji}</option>
                            ))}
                          </select>
                          <div className="flex space-x-2">
                            <button
                              onClick={saveEdit}
                              className="flex-1 bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded text-sm flex items-center justify-center space-x-1"
                            >
                              <Check className="w-4 h-4" />
                              <span>Save</span>
                            </button>
                            <button
                              onClick={cancelEdit}
                              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-2 py-1 rounded text-sm flex items-center justify-center space-x-1"
                            >
                              <X className="w-4 h-4" />
                              <span>Cancel</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        // View Mode
                        <>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <span className="text-2xl">{item.emoji}</span>
                              <div>
                                <h5 className="font-semibold text-gray-900">{item.name}</h5>
                                <p className="text-sm text-gray-600">ID: {item.id}</p>
                              </div>
                            </div>
                            <div className="flex space-x-1">
                              <button
                                onClick={() => startEdit(item)}
                                className="p-2 text-blue-600 hover:bg-blue-100 rounded transition-colors"
                                title="Edit item"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => deleteItem(item.id)}
                                className="p-2 text-red-600 hover:bg-red-100 rounded transition-colors"
                                title="Delete item"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </React.Fragment>
          ))}

          {items.length === 0 && (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">No items yet</h3>
              <p className="text-gray-600">Add your first item using the form above!</p>
            </div>
          )}
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{items.length}</div>
            <div className="text-sm text-blue-800">Total Items</div>
          </div>
          <div className="bg-green-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{Object.keys(groupedItems).length}</div>
            <div className="text-sm text-green-800">Categories</div>
          </div>
          <div className="bg-purple-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{new Set(items.map(i => i.emoji)).size}</div>
            <div className="text-sm text-purple-800">Unique Emojis</div>
          </div>
          <div className="bg-orange-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">{editingId ? '1' : '0'}</div>
            <div className="text-sm text-orange-800">Editing</div>
          </div>
        </div>

        {/* Code Examples */}
        <div className="bg-gray-900 text-green-400 rounded-lg p-6">
          <h4 className="text-white text-lg font-semibold mb-4">Lists and Keys Examples:</h4>
          <pre className="text-sm overflow-x-auto">
            <code>{`// Rendering a list with keys
const items = [
  { id: '1', name: 'Apple', emoji: '🍎' },
  { id: '2', name: 'Banana', emoji: '🍌' }
];

// ✅ Correct: Using unique, stable keys
{items.map(item => (
  <div key={item.id}>
    {item.emoji} {item.name}
  </div>
))}

// ❌ Avoid: Using array index as key (not stable)
{items.map((item, index) => (
  <div key={index}>  // Don't do this
    {item.name}
  </div>
))}

// React Fragments - Multiple elements without wrapper
{items.map(item => (
  <React.Fragment key={item.id}>
    <h3>{item.name}</h3>
    <p>{item.description}</p>
  </React.Fragment>
))}

// Short syntax for fragments (when no key needed)
return (
  <>
    <Header />
    <Main />
    <Footer />
  </>
);`}</code>
          </pre>
        </div>

        {/* Best Practices */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h4 className="font-semibold text-yellow-900 mb-4">🎯 Lists and Keys Best Practices:</h4>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-yellow-800">
            <div>
              <h5 className="font-medium mb-2">✅ Do:</h5>
              <ul className="space-y-1">
                <li>• Use unique, stable IDs as keys</li>
                <li>• Keep keys consistent across renders</li>
                <li>• Use React.Fragment for grouping</li>
                <li>• Extract list items to components</li>
                <li>• Use key prop on outermost element</li>
              </ul>
            </div>
            <div>
              <h5 className="font-medium mb-2">❌ Don't:</h5>
              <ul className="space-y-1">
                <li>• Use array index as key (unless static)</li>
                <li>• Generate keys randomly in render</li>
                <li>• Use unstable keys (Math.random())</li>
                <li>• Forget keys in list items</li>
                <li>• Use non-unique keys</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter14;