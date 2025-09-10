import React, { useState } from 'react';
import ChapterLayout from '../../components/ChapterLayout';
import { Search, Filter, Download, Eye, Edit, Trash2 } from 'lucide-react';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive' | 'Pending';
  joinDate: string;
  lastLogin: string;
  avatar: string;
}

const Chapter16: React.FC = () => {
  const [users] = useState<User[]>([
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active', joinDate: '2023-01-15', lastLogin: '2024-01-15', avatar: '👩‍💼' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'Editor', status: 'Active', joinDate: '2023-02-20', lastLogin: '2024-01-14', avatar: '👨‍💻' },
    { id: 3, name: 'Carol Davis', email: 'carol@example.com', role: 'Viewer', status: 'Inactive', joinDate: '2023-03-10', lastLogin: '2023-12-20', avatar: '👩‍🎨' },
    { id: 4, name: 'David Wilson', email: 'david@example.com', role: 'Editor', status: 'Active', joinDate: '2023-04-05', lastLogin: '2024-01-13', avatar: '👨‍🔬' },
    { id: 5, name: 'Eve Brown', email: 'eve@example.com', role: 'Admin', status: 'Pending', joinDate: '2024-01-01', lastLogin: 'Never', avatar: '👩‍🚀' },
    { id: 6, name: 'Frank Miller', email: 'frank@example.com', role: 'Viewer', status: 'Active', joinDate: '2023-05-12', lastLogin: '2024-01-12', avatar: '👨‍🎓' },
    { id: 7, name: 'Grace Lee', email: 'grace@example.com', role: 'Editor', status: 'Active', joinDate: '2023-06-18', lastLogin: '2024-01-11', avatar: '👩‍⚕️' },
    { id: 8, name: 'Henry Taylor', email: 'henry@example.com', role: 'Viewer', status: 'Inactive', joinDate: '2023-07-22', lastLogin: '2023-11-30', avatar: '👨‍🍳' }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortField, setSortField] = useState<keyof User>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Filter users based on search and filters
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'All' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'All' || user.status === statusFilter;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  // Sort users
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    let aValue = a[sortField];
    let bValue = b[sortField];
    
    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = (bValue as string).toLowerCase();
    }
    
    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (field: keyof User) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Inactive': return 'bg-red-100 text-red-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Admin': return 'bg-purple-100 text-purple-800';
      case 'Editor': return 'bg-blue-100 text-blue-800';
      case 'Viewer': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Name', 'Email', 'Role', 'Status', 'Join Date', 'Last Login'];
    const csvData = [
      headers.join(','),
      ...sortedUsers.map(user => [
        user.id,
        `"${user.name}"`,
        user.email,
        user.role,
        user.status,
        user.joinDate,
        user.lastLogin
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'users.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const roles = ['All', ...Array.from(new Set(users.map(u => u.role)))];
  const statuses = ['All', ...Array.from(new Set(users.map(u => u.status)))];

  return (
    <ChapterLayout
      chapterNumber={16}
      title="Map and Table"
      description="Mapping over JSON data and displaying it in interactive tables with sorting and filtering"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Tables with Map</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Learn how to use the map() function to render JSON data in tables, 
            implement sorting, filtering, and other interactive features.
          </p>
        </div>

        {/* Controls */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Search name or email..."
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Role</label>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {roles.map(role => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={exportToCSV}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{users.length}</div>
            <div className="text-sm text-blue-800">Total Users</div>
          </div>
          <div className="bg-green-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{filteredUsers.length}</div>
            <div className="text-sm text-green-800">Filtered Results</div>
          </div>
          <div className="bg-purple-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{users.filter(u => u.status === 'Active').length}</div>
            <div className="text-sm text-purple-800">Active Users</div>
          </div>
          <div className="bg-orange-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">{users.filter(u => u.role === 'Admin').length}</div>
            <div className="text-sm text-orange-800">Administrators</div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {[
                    { key: 'id' as keyof User, label: 'ID' },
                    { key: 'name' as keyof User, label: 'Name' },
                    { key: 'email' as keyof User, label: 'Email' },
                    { key: 'role' as keyof User, label: 'Role' },
                    { key: 'status' as keyof User, label: 'Status' },
                    { key: 'joinDate' as keyof User, label: 'Join Date' },
                    { key: 'lastLogin' as keyof User, label: 'Last Login' }
                  ].map(({ key, label }) => (
                    <th
                      key={key}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                      onClick={() => handleSort(key)}
                    >
                      <div className="flex items-center space-x-1">
                        <span>{label}</span>
                        {sortField === key && (
                          <span className="text-blue-500">
                            {sortDirection === 'asc' ? '↑' : '↓'}
                          </span>
                        )}
                      </div>
                    </th>
                  ))}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sortedUsers.map((user, index) => (
                  <tr 
                    key={user.id} 
                    className={`hover:bg-gray-50 transition-colors ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      #{user.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{user.avatar}</span>
                        <span className="text-sm font-medium text-gray-900">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleColor(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(user.status)}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {user.joinDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {user.lastLogin}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-900 p-1 hover:bg-blue-100 rounded transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="text-green-600 hover:text-green-900 p-1 hover:bg-green-100 rounded transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="text-red-600 hover:text-red-900 p-1 hover:bg-red-100 rounded transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {sortedUsers.length === 0 && (
            <div className="text-center py-12">
              <Filter className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No users found</h3>
              <p className="text-gray-600">Try adjusting your search or filters</p>
            </div>
          )}
        </div>

        {/* JSON Data Display */}
        <div className="bg-gray-900 rounded-lg p-6">
          <h3 className="text-white text-lg font-semibold mb-4">Raw JSON Data (First 3 Users)</h3>
          <pre className="text-green-400 text-sm overflow-x-auto">
            <code>
              {JSON.stringify(users.slice(0, 3), null, 2)}
            </code>
          </pre>
        </div>

        {/* Code Example */}
        <div className="bg-gray-900 text-green-400 rounded-lg p-6">
          <h4 className="text-white text-lg font-semibold mb-4">Map and Table Implementation:</h4>
          <pre className="text-sm overflow-x-auto">
            <code>{`// Sample data structure
const users = [
  { id: 1, name: 'Alice', email: 'alice@example.com', role: 'Admin' },
  { id: 2, name: 'Bob', email: 'bob@example.com', role: 'Editor' }
];

// Filter data based on search
const filteredUsers = users.filter(user => 
  user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  user.email.toLowerCase().includes(searchTerm.toLowerCase())
);

// Sort data
const sortedUsers = [...filteredUsers].sort((a, b) => {
  if (sortDirection === 'asc') {
    return a[sortField] < b[sortField] ? -1 : 1;
  }
  return a[sortField] > b[sortField] ? -1 : 1;
});

// Render table with map()
<table>
  <thead>
    <tr>
      <th onClick={() => handleSort('name')}>Name</th>
      <th onClick={() => handleSort('email')}>Email</th>
      <th onClick={() => handleSort('role')}>Role</th>
    </tr>
  </thead>
  <tbody>
    {sortedUsers.map(user => (
      <tr key={user.id}>
        <td>{user.name}</td>
        <td>{user.email}</td>
        <td>{user.role}</td>
      </tr>
    ))}
  </tbody>
</table>

// Export to CSV
const exportToCSV = () => {
  const headers = ['Name', 'Email', 'Role'];
  const csvData = [
    headers.join(','),
    ...users.map(user => 
      [user.name, user.email, user.role].join(',')
    )
  ].join('\\n');
  
  const blob = new Blob([csvData], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'data.csv';
  link.click();
};`}</code>
          </pre>
        </div>

        {/* Best Practices */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 mb-4">✅ Table Best Practices</h4>
            <ul className="space-y-2 text-green-800 text-sm">
              <li>• Use unique keys for table rows (user.id)</li>
              <li>• Implement proper sorting and filtering</li>
              <li>• Make tables responsive with horizontal scroll</li>
              <li>• Add loading and empty states</li>
              <li>• Use semantic HTML table elements</li>
              <li>• Consider pagination for large datasets</li>
            </ul>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-semibold text-blue-900 mb-4">🚀 Performance Tips</h4>
            <ul className="space-y-2 text-blue-800 text-sm">
              <li>• Use React.memo for table rows if needed</li>
              <li>• Debounce search input for large datasets</li>
              <li>• Implement virtual scrolling for 1000+ rows</li>
              <li>• Cache sorted/filtered results when possible</li>
              <li>• Use stable sort algorithms</li>
              <li>• Consider server-side pagination</li>
            </ul>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter16;