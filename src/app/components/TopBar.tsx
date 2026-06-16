import { Bell, MessageSquare, User, Settings, Search, Bookmark } from 'lucide-react';
import { Screen } from '../App';

interface TopBarProps {
  navigateTo: (screen: Screen) => void;
}

export function TopBar({ navigateTo }: TopBarProps) {
  return (
    <div className="fixed top-0 right-0 left-72 bg-white/95 backdrop-blur-md border-b border-[#d3d3d3]/30 shadow-sm z-40">
      <div className="px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Left - Search Bar */}
          <div className="flex-1 max-w-xl">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6f6f6f] group-focus-within:text-[#FFC300] transition-colors" />
              <input
                type="text"
                placeholder="Search jobs, companies, courses..."
                className="w-full pl-12 pr-4 py-2.5 bg-[#f6f6f6] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#FFC300] focus:bg-white focus:ring-2 focus:ring-[#FFC300]/20 text-[#000000] transition-all text-sm"
              />
            </div>
          </div>

          {/* Right - Icons */}
          <div className="flex items-center gap-2">
            {/* Saved */}
            <button
              onClick={() => navigateTo('saved')}
              className="relative p-3 text-[#6f6f6f] hover:text-[#023047] hover:bg-[#f6f6f6] rounded-xl transition-all group"
              title="Saved Items"
            >
              <Bookmark className="w-5 h-5 group-hover:scale-110 transition-transform group-hover:fill-[#FFC300]" />
              <span className="absolute top-2 right-2 w-5 h-5 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] text-xs font-semibold rounded-full flex items-center justify-center shadow-lg">
                7
              </span>
            </button>

            {/* Messages */}
            <button
              onClick={() => navigateTo('chat')}
              className="relative p-3 text-[#6f6f6f] hover:text-[#023047] hover:bg-[#f6f6f6] rounded-xl transition-all group"
              title="Messages"
            >
              <MessageSquare className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="absolute top-2 right-2 w-5 h-5 bg-gradient-to-r from-[#FFC300] to-[#ffdd57] text-[#000000] text-xs font-semibold rounded-full flex items-center justify-center shadow-lg">
                3
              </span>
            </button>

            {/* Notifications */}
            <button
              onClick={() => navigateTo('notifications')}
              className="relative p-3 text-[#6f6f6f] hover:text-[#023047] hover:bg-[#f6f6f6] rounded-xl transition-all group"
              title="Notifications"
            >
              <Bell className="w-5 h-5 group-hover:scale-110 transition-transform group-hover:animate-pulse" />
              <span className="absolute top-2 right-2 w-5 h-5 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-semibold rounded-full flex items-center justify-center shadow-lg">
                5
              </span>
            </button>

            {/* Divider */}
            <div className="w-px h-8 bg-[#d3d3d3]/50"></div>

            {/* Settings */}
            <button
              onClick={() => navigateTo('settings')}
              className="p-3 text-[#6f6f6f] hover:text-[#023047] hover:bg-[#f6f6f6] rounded-xl transition-all group"
              title="Settings"
            >
              <Settings className="w-5 h-5 group-hover:scale-110 group-hover:rotate-45 transition-all" />
            </button>

            {/* Profile Avatar */}
            <button
              onClick={() => navigateTo('profile')}
              className="ml-2 relative group"
              title="View Profile"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#FFC300] to-[#ffdd57] rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-105 transition-all">
                <span className="text-[#000000] font-semibold text-sm">JD</span>
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}