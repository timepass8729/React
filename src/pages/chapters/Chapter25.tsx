import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import ChapterLayout from '../../components/ChapterLayout';
import { Calendar, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import 'react-datepicker/dist/react-datepicker.css';

interface DataItem {
  id: number;
  title: string;
  description: string;
  date: string;
  category: string;
  status: 'Active' | 'Inactive' | 'Pending';
}

const Chapter25: React.FC = () => {
  // Date picker states
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
  const [startDate, endDate] = dateRange;

  // Sample data for pagination
  const allData: DataItem[] = Array.from({ length: 87 }, (_, index) => ({
    id: index + 1,
    title: `Item ${index + 1}`,
    description: `This is a description for item number ${index + 1}. It contains some sample text to demonstrate the pagination functionality.`,
    date: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toLocaleDateString(),
    category: ['Technology', 'Design', 'Business', 'Science', 'Health'][Math.floor(Math.random() * 5)],
    status: ['Active', 'Inactive', 'Pending'][Math.floor(Math.random() * 3)] as 'Active' | 'Inactive' | 'Pending'
  }));

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [filterCategory, setFilterCategory] = useState('All');

  // Filter data
  const filteredData = allData.filter(item => 
    filterCategory === 'All' || item.category === filterCategory
  );

  // Calculate pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = filteredData.slice(startIndex, endIndex);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [filterCategory, itemsPerPage]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Inactive': return 'bg-red-100 text-red-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const categories = ['All', ...Array.from(new Set(allData.map(item => item.category)))];

  // Generate page numbers for pagination controls
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const start = Math.max(1, currentPage - 2);
      const end = Math.min(totalPages, start + maxVisible - 1);
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
    }
    
    return pages;
  };

  const nextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  };

  const prevPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <ChapterLayout
      chapterNumber={25}
      title="Date Picker & Pagination"
      description="Learn to integrate third-party date pickers and implement pagination for large datasets"
    >
      <div className="space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Date Picker & Pagination</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Learn how to integrate third-party libraries like react-datepicker and implement 
            efficient pagination to handle large datasets with better user experience.
          </p>
        </div>

        {/* Date Picker Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
          <h3 className="text-xl font-semibold text-blue-900 mb-6 flex items-center">
            <Calendar className="w-6 h-6 mr-2" />
            React DatePicker Integration
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Single Date Picker */}
            <div>
              <h4 className="font-medium text-blue-800 mb-4">Single Date Selection</h4>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <DatePicker
                  selected={selectedDate}
                  onChange={(date: Date) => setSelectedDate(date)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholderText="Select a date"
                  dateFormat="MMMM d, yyyy"
                />
                <div className="mt-3 p-3 bg-blue-50 rounded border border-blue-200">
                  <div className="text-sm text-blue-800">
                    <strong>Selected:</strong><br />
                    {selectedDate.toLocaleDateString('en-US', { 
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Date Range Picker */}
            <div>
              <h4 className="font-medium text-blue-800 mb-4">Date Range Selection</h4>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <DatePicker
                  selectsRange
                  startDate={startDate}
                  endDate={endDate}
                  onChange={(update) => setDateRange(update)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholderText="Select date range"
                  dateFormat="MMM d, yyyy"
                  isClearable
                />
                <div className="mt-3 p-3 bg-blue-50 rounded border border-blue-200">
                  <div className="text-sm text-blue-800">
                    <strong>Range:</strong><br />
                    {startDate ? startDate.toLocaleDateString() : 'Start date'} - {' '}
                    {endDate ? endDate.toLocaleDateString() : 'End date'}
                  </div>
                </div>
              </div>
            </div>

            {/* Inline Calendar */}
            <div>
              <h4 className="font-medium text-blue-800 mb-4">Inline Calendar</h4>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <DatePicker
                  selected={selectedDate}
                  onChange={(date: Date) => setSelectedDate(date)}
                  inline
                  calendarClassName="w-full"
                />
              </div>
            </div>
          </div>

          {/* Advanced Date Picker Options */}
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-4 border border-blue-200">
              <h4 className="font-medium text-blue-800 mb-3">With Time Selection</h4>
              <DatePicker
                selected={selectedDate}
                onChange={(date: Date) => setSelectedDate(date)}
                showTimeSelect
                timeFormat="HH:mm"
                timeIntervals={15}
                timeCaption="Time"
                dateFormat="MMMM d, yyyy h:mm aa"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="bg-white rounded-lg p-4 border border-blue-200">
              <h4 className="font-medium text-blue-800 mb-3">Disabled Weekends</h4>
              <DatePicker
                selected={selectedDate}
                onChange={(date: Date) => setSelectedDate(date)}
                filterDate={(date) => date.getDay() !== 0 && date.getDay() !== 6}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholderText="Weekdays only"
              />
            </div>
          </div>
        </div>

        {/* Pagination Section */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-8">
          <h3 className="text-xl font-semibold text-green-900 mb-6">
            Data Pagination Demo
          </h3>
          
          {/* Pagination Controls */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div className="flex items-center space-x-4">
              <div>
                <label className="text-sm font-medium text-green-800 mr-2">Category:</label>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="border border-green-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-green-500"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="text-sm font-medium text-green-800 mr-2">Per page:</label>
                <select
                  value={itemsPerPage}
                  onChange={(e) => setItemsPerPage(Number(e.target.value))}
                  className="border border-green-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-green-500"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>
              </div>
            </div>
            
            <div className="text-sm text-green-700">
              Showing {startIndex + 1}-{Math.min(endIndex, filteredData.length)} of {filteredData.length} items
            </div>
          </div>

          {/* Data Table */}
          <div className="bg-white rounded-lg border border-green-200 overflow-hidden mb-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-green-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-green-900 uppercase tracking-wider">
                      ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-green-900 uppercase tracking-wider">
                      Title
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-green-900 uppercase tracking-wider">
                      Description
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-green-900 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-green-900 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-green-900 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-green-200">
                  {currentData.map((item) => (
                    <tr key={item.id} className="hover:bg-green-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        #{item.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.title}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                        {item.description}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{item.date}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(item.status)}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center justify-between">
            <button
              onClick={prevPage}
              disabled={currentPage === 1}
              className="flex items-center space-x-2 px-4 py-2 border border-green-300 rounded-lg text-sm font-medium text-green-700 bg-white hover:bg-green-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center space-x-2">
              {getPageNumbers().map((page) => (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    currentPage === page
                      ? 'bg-green-600 text-white'
                      : 'text-green-700 bg-white border border-green-300 hover:bg-green-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              
              {totalPages > 5 && currentPage < totalPages - 2 && (
                <>
                  <span className="text-green-600">...</span>
                  <button
                    onClick={() => goToPage(totalPages)}
                    className="px-3 py-2 text-sm font-medium text-green-700 bg-white border border-green-300 hover:bg-green-50 rounded-lg transition-colors"
                  >
                    {totalPages}
                  </button>
                </>
              )}
            </div>

            <button
              onClick={nextPage}
              disabled={currentPage === totalPages}
              className="flex items-center space-x-2 px-4 py-2 border border-green-300 rounded-lg text-sm font-medium text-green-700 bg-white hover:bg-green-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-blue-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{allData.length}</div>
            <div className="text-sm text-gray-600">Total Items</div>
          </div>
          <div className="bg-green-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{filteredData.length}</div>
            <div className="text-sm text-gray-600">Filtered</div>
          </div>
          <div className="bg-purple-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{totalPages}</div>
            <div className="text-sm text-gray-600">Total Pages</div>
          </div>
          <div className="bg-orange-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">{currentPage}</div>
            <div className="text-sm text-gray-600">Current Page</div>
          </div>
          <div className="bg-pink-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-pink-600">{itemsPerPage}</div>
            <div className="text-sm text-gray-600">Per Page</div>
          </div>
        </div>

        {/* Code Examples */}
        <div className="bg-gray-900 text-green-400 rounded-lg p-6">
          <h4 className="text-white text-lg font-semibold mb-4">Implementation Examples:</h4>
          <pre className="text-sm overflow-x-auto">
            <code>{`// 1. Install React DatePicker
npm install react-datepicker
npm install @types/react-datepicker  // For TypeScript

// 2. Basic DatePicker Setup
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const MyComponent = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  return (
    <DatePicker
      selected={selectedDate}
      onChange={(date) => setSelectedDate(date)}
      dateFormat="MMMM d, yyyy"
      className="form-input"
    />
  );
};

// 3. Date Range Picker
const [dateRange, setDateRange] = useState([null, null]);
const [startDate, endDate] = dateRange;

<DatePicker
  selectsRange
  startDate={startDate}
  endDate={endDate}
  onChange={(update) => setDateRange(update)}
  placeholderText="Select date range"
  isClearable
/>

// 4. Pagination Hook
const usePagination = (data, itemsPerPage = 10) => {
  const [currentPage, setCurrentPage] = useState(1);
  
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = data.slice(startIndex, endIndex);
  
  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };
  
  const nextPage = () => goToPage(currentPage + 1);
  const prevPage = () => goToPage(currentPage - 1);
  
  return {
    currentData,
    currentPage,
    totalPages,
    goToPage,
    nextPage,
    prevPage,
    startIndex,
    endIndex
  };
};

// 5. Usage with Filters
const DataTable = ({ data }) => {
  const [filter, setFilter] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  const filteredData = data.filter(item =>
    item.title.toLowerCase().includes(filter.toLowerCase())
  );
  
  const {
    currentData,
    currentPage,
    totalPages,
    goToPage,
    nextPage,
    prevPage
  } = usePagination(filteredData, itemsPerPage);
  
  return (
    <div>
      <input
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Search..."
      />
      
      <table>
        <tbody>
          {currentData.map(item => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>{item.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {/* Pagination Controls */}
      <div>
        <button onClick={prevPage} disabled={currentPage === 1}>
          Previous
        </button>
        
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => goToPage(i + 1)}
            className={currentPage === i + 1 ? 'active' : ''}
          >
            {i + 1}
          </button>
        ))}
        
        <button onClick={nextPage} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
      
      <div>
        Showing {(currentPage - 1) * itemsPerPage + 1}-{Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length}
      </div>
    </div>
  );
};`}</code>
          </pre>
        </div>

        {/* Best Practices */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 mb-4">✅ Best Practices</h4>
            <ul className="space-y-2 text-green-800 text-sm">
              <li>• Use server-side pagination for large datasets</li>
              <li>• Show loading states during data fetching</li>
              <li>• Implement proper keyboard navigation</li>
              <li>• Add ARIA labels for accessibility</li>
              <li>• Validate date inputs and handle edge cases</li>
              <li>• Use debounced search to avoid excessive API calls</li>
              <li>• Preserve page state in URL for bookmarking</li>
              <li>• Handle timezone considerations properly</li>
            </ul>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h4 className="font-semibold text-yellow-900 mb-4">💡 Performance Tips</h4>
            <ul className="space-y-2 text-yellow-800 text-sm">
              <li>• Use React.memo for table rows if expensive</li>
              <li>• Implement virtual scrolling for very large lists</li>
              <li>• Cache paginated data when possible</li>
              <li>• Use skeleton loading for better UX</li>
              <li>• Optimize date picker bundle size</li>
              <li>• Consider lazy loading for calendar components</li>
              <li>• Use pagination with search parameters</li>
              <li>• Implement proper error boundaries</li>
            </ul>
          </div>
        </div>
      </div>
    </ChapterLayout>
  );
};

export default Chapter25;