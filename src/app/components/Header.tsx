import { Search, Briefcase } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export function Header({ searchQuery, setSearchQuery }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Briefcase className="w-8 h-8 text-blue-600" />
            <h1 className="text-blue-600">JobPortal</h1>
          </div>
          
          <nav className="hidden md:flex gap-6">
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
              Find Jobs
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
              Companies
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
              Post a Job
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
              Sign In
            </a>
          </nav>
        </div>
        
        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search for jobs, companies, or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
    </header>
  );
}
