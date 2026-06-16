import { Filter } from 'lucide-react';

interface JobFiltersProps {
  selectedType: string;
  setSelectedType: (type: string) => void;
  selectedLocation: string;
  setSelectedLocation: (location: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

export function JobFilters({
  selectedType,
  setSelectedType,
  selectedLocation,
  setSelectedLocation,
  selectedCategory,
  setSelectedCategory,
}: JobFiltersProps) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
      <div className="flex items-center gap-2 mb-6">
        <Filter className="w-5 h-5 text-gray-700" />
        <h3 className="text-gray-900">Filters</h3>
      </div>
      
      <div className="space-y-6">
        <div>
          <label className="block text-gray-700 mb-2">Job Type</label>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Remote">Remote</option>
          </select>
        </div>
        
        <div>
          <label className="block text-gray-700 mb-2">Location</label>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Locations</option>
            <option value="San Francisco, CA">San Francisco, CA</option>
            <option value="New York, NY">New York, NY</option>
            <option value="Austin, TX">Austin, TX</option>
            <option value="Seattle, WA">Seattle, WA</option>
            <option value="Boston, MA">Boston, MA</option>
            <option value="Remote">Remote</option>
          </select>
        </div>
        
        <div>
          <label className="block text-gray-700 mb-2">Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Categories</option>
            <option value="Engineering">Engineering</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
            <option value="Product">Product</option>
            <option value="Data">Data</option>
          </select>
        </div>
        
        <button
          onClick={() => {
            setSelectedType('all');
            setSelectedLocation('all');
            setSelectedCategory('all');
          }}
          className="w-full px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
}
