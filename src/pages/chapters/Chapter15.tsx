import React, { useState } from 'react';
import ChapterLayout from '../../components/ChapterLayout';
import { ChevronDown, ChevronRight, Plus, Trash2, Edit2 } from 'lucide-react';

interface NestedItem {
  id: string;
  name: string;
  children?: NestedItem[];
  emoji: string;
}

const Chapter15: React.FC = () => {
  const [data, setData] = useState<NestedItem[]>([
    {
      id: '1',
      name: 'Fruits',
      emoji: '🍎',
      children: [
        { id: '1-1', name: 'Citrus', emoji: '🍊', children: [
          { id: '1-1-1', name: 'Orange', emoji: '🍊' },
          { id: '1-1-2', name: 'Lemon', emoji: '🍋' },
          { id: '1-1-3', name: 'Lime', emoji: '🟢' }
        ]},
        { id: '1-2', name: 'Berries', emoji: '🍓', children: [
          { id: '1-2-1', name: 'Strawberry', emoji: '🍓' },
          { id: '1-2-2', name: 'Blueberry', emoji: '🫐' },
          { id: '1-2-3', name: 'Raspberry', emoji: '🫐' }
        ]},
        { id: '1-3', name: 'Tropical', emoji: '🥭', children: [
          { id: '1-3-1', name: 'Mango', emoji: '🥭' },
          { id: '1-3-2', name: 'Pineapple', emoji: '🍍' },
          { id: '1-3-3', name: 'Coconut', emoji: '🥥' }
        ]}
      ]
    },
    {
      id: '2',
      name: 'Vegetables',
      emoji: '🥕',
      children: [
        { id: '2-1', name: 'Root Vegetables', emoji: '🥕', children: [
          { id: '2-1-1', name: 'Carrot', emoji: '🥕' },
          { id: '2-1-2', name: 'Potato', emoji: '🥔' },
          { id: '2-1-3', name: 'Onion', emoji: '🧅' }
        ]},
        { id: '2-2', name: 'Leafy Greens', emoji: '🥬', children: [
          { id: '2-2-1', name: 'Lettuce', emoji: '🥬' },
          { id: '2-2-2', name: 'Spinach', emoji: '🥬' },
          { id: '2-2-3', name: 'Kale', emoji: '🥬' }
        ]}
      ]
    },
    {
      id: '3',
      name: 'Grains',
      emoji: '🌾',
      children: [
        { id: '3-1', name: 'Rice', emoji: '🍚' },
        { id: '3-2', name: 'Wheat', emoji: '🌾' },
        { id: '3-3', name: 'Oats', emoji: '🥣' }
      ]
    }
  ]);

  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set(['1', '2', '1-1', '1-2']));
  const [newItemName, setNewItemName] = useState('');
  const [selectedParent, setSelectedParent] = useState('1');

  const toggleExpand = (id: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const findItemById = (items: NestedItem[], targetId: string): NestedItem | null => {
    for (const item of items) {
      if (item.id === targetId) {
        return item;
      }
      if (item.children) {
        const found = findItemById(item.children, targetId);
        if (found) return found;
      }
    }
    return null;
  };

  const addItem = () => {
    if (!newItemName.trim()) return;

    const newItem: NestedItem = {
      id: `${Date.now()}`,
      name: newItemName,
      emoji: '🆕'
    };

    const addToParent = (items: NestedItem[]): NestedItem[] => {
      return items.map(item => {
        if (item.id === selectedParent) {
          return {
            ...item,
            children: [...(item.children || []), newItem]
          };
        }
        if (item.children) {
          return {
            ...item,
            children: addToParent(item.children)
          };
        }
        return item;
      });
    };

    setData(addToParent(data));
    setNewItemName('');
  };

  const deleteItem = (targetId: string) => {
    const removeFromItems = (items: NestedItem[]): NestedItem[] => {
      return items.filter(item => {
        if (item.id === targetId) return false;
        if (item.children) {
          item.children = removeFromItems(item.children);
        }
        return true;
      });
    };

    setData(removeFromItems(data));
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      newSet.delete(targetId);
      return newSet;
    });
  };

  const getAllItems = (items: NestedItem[], level: number = 0): Array<{item: NestedItem, level: number}> => {
    const result: Array<{item: NestedItem, level: number}> = [];
    for (const item of items) {
      result.push({ item, level });
      if (item.children && item.children.length > 0) {
        result.push(...getAllItems(item.children, level + 1));
      }
    }
    return result;
  };

  const countItems = (items: NestedItem[]): number => {
    return items.reduce((count, item) => {
      return count + 1 + (item.children ? countItems(item.children) : 0);
    }, 0);
  };

  const NestedList: React.FC<{ items: NestedItem[]; level?: number }> = ({ items, level = 0 }) => {
    return (
      <div className={level > 0 ? 'ml-6 border-l border-gray-200 pl-4' : ''}>
        {items.map((item, index) => (
          <div key={item.id} className="mb-2">
            <div className={`flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 transition-colors ${
              level === 0 ? 'bg-blue-50 border border-blue-200' :
              level === 1 ? 'bg-green-50 border border-green-200' :
              'bg-yellow-50 border border-yellow-200'
            }`}>
              {/* Expand/Collapse Button */}
              {item.children && item.children.length > 0 && (
                <button
                  onClick={() => toggleExpand(item.id)}
                  className="p-1 hover:bg-white rounded transition-colors"
                >
                  {expandedItems.has(item.id) ? (
                    <ChevronDown className="w-4 h-4 text-gray-600" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-gray-600" />
                  )}
                </button>
              )}
              
              {/* Item Icon */}
              <span className="text-xl">{item.emoji}</span>
              
              {/* Item Info */}
              <div className="flex-1">
                <span className={`font-medium ${
                  level === 0 ? 'text-blue-900' :
                  level === 1 ? 'text-green-900' :
                  'text-yellow-900'
                }`}>
                  {item.name}
                </span>
                <div className="text-xs text-gray-500">
                  ID: {item.id} | Level: {level}
                  {item.children && ` | Children: ${item.children.length}`}
                </div>
              </div>
              
              {/* Actions */}
              <button
                onClick={() => deleteItem(item.id)}
                className="p-1 text-red-600 hover:bg-red-100 rounded transition-colors"
                title="Delete item"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            
            {/* Render Children */}
            {item.children && 
             item.children.length > 0 && 
             expandedItems.has(item.id) && (
              <div className="mt-2">
                <NestedList items={item.children} level={level + 1} />
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  const flatItems = getAllItems(data);
  const parentOptions = flatItems.filter(({item}) => item.children !== undefined);

  return (
    <ChapterLayout
      chapterNumber={15}
      title="Lists, Nested Lists"
      description="Handling complex nested data structures with recursive rendering"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Nested Lists & Recursive Rendering</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Learn how to render nested data structures recursively, handle tree-like data, 
            and manage expand/collapse states for hierarchical content.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{data.length}</div>
            <div className="text-sm text-blue-800">Root Items</div>
          </div>
          <div className="bg-green-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{countItems(data)}</div>
            <div className="text-sm text-green-800">Total Items</div>
          </div>
          <div className="bg-purple-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{expandedItems.size}</div>
            <div className="text-sm text-purple-800">Expanded</div>
          </div>
          <div className="bg-orange-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">3</div>
            <div className="text-sm text-orange-800">Max Levels</div>
          </div>
        </div>

        {/* Add Item */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Item</h3>
          
          <div className="grid md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Item Name</label>
              <input
                type="text"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter item name"
              />
            </div>
            
            <div>
              <label className="block text-gray-700 font-medium mb-2">Add to Parent</label>
              <select
                value={selectedParent}
                onChange={(e) => setSelectedParent(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {parentOptions.map(({item, level}) => (
                  <option key={item.id} value={item.id}>
                    {'  '.repeat(level)} {item.emoji} {item.name}
                  </option>
                ))}
              </select>
            </div>
            
            <button
              onClick={addItem}
              disabled={!newItemName.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Item</span>
            </button>
          </div>
        </div>

        {/* Nested List Display */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Nested Categories</h3>
            <div className="flex space-x-2">
              <button
                onClick={() => setExpandedItems(new Set(flatItems.map(({item}) => item.id)))}
                className="text-sm bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded transition-colors"
              >
                Expand All
              </button>
              <button
                onClick={() => setExpandedItems(new Set())}
                className="text-sm bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded transition-colors"
              >
                Collapse All
              </button>
            </div>
          </div>
          
          <NestedList items={data} />
        </div>

        {/* Flat View */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Flat View (All Items)</h3>
          <div className="space-y-2">
            {flatItems.map(({item, level}, index) => (
              <div key={`${item.id}-flat`} className="flex items-center space-x-3 p-2 bg-white rounded border">
                <span className="text-sm text-gray-500 w-8">#{index + 1}</span>
                <span className="text-sm text-gray-400">{'└─'.repeat(level)}</span>
                <span className="text-lg">{item.emoji}</span>
                <span className="font-medium">{item.name}</span>
                <span className="text-xs text-gray-500">Level {level}</span>
                <span className="text-xs text-gray-400">ID: {item.id}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Code Example */}
        <div className="bg-gray-900 text-green-400 rounded-lg p-6">
          <h4 className="text-white text-lg font-semibold mb-4">Recursive Nested List Component:</h4>
          <pre className="text-sm overflow-x-auto">
            <code>{`// Recursive component for nested lists
const NestedList = ({ items, level = 0 }) => {
  return (
    <div className={level > 0 ? 'ml-6 border-l pl-4' : ''}>
      {items.map((item) => (
        <div key={item.id}>
          {/* Item content */}
          <div className="flex items-center space-x-2">
            {item.children && (
              <button onClick={() => toggleExpand(item.id)}>
                {expanded ? <ChevronDown /> : <ChevronRight />}
              </button>
            )}
            <span>{item.name}</span>
          </div>
          
          {/* Recursive rendering of children */}
          {item.children && 
           expanded && 
           item.children.length > 0 && (
            <NestedList 
              items={item.children} 
              level={level + 1} 
            />
          )}
        </div>
      ))}
    </div>
  );
};

// Data structure
const data = [
  {
    id: '1',
    name: 'Fruits',
    children: [
      {
        id: '1-1',
        name: 'Citrus',
        children: [
          { id: '1-1-1', name: 'Orange' },
          { id: '1-1-2', name: 'Lemon' }
        ]
      }
    ]
  }
];`}</code>
          </pre>
        </div>

        {/* Best Practices */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 mb-4">✅ Best Practices</h4>
            <ul className="space-y-2 text-green-800 text-sm">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></span>
                Use unique, stable keys for each item
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></span>
                Implement proper expand/collapse state management
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></span>
                Pass level/depth information to child components
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></span>
                Use visual indicators for hierarchy (indentation, borders)
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></span>
                Consider performance for large nested structures
              </li>
            </ul>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h4 className="font-semibold text-red-900 mb-4">❌ Common Pitfalls</h4>
            <ul className="space-y-2 text-red-800 text-sm">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></span>
                Using array index as key in nested structures
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></span>
                Not handling deep nesting performance issues
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></span>
                Forgetting to handle empty children arrays
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></span>
                Not providing proper accessibility for tree structures
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></span>
                Mutating nested data structures directly
              </li>
            </ul>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter15;