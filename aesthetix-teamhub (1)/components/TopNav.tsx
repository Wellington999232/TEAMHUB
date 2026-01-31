
import React, { useState } from 'react';
import { Search, Filter, User as UserIcon, LogOut, Settings, Bell } from 'lucide-react';
import { User } from '../types';

interface TopNavProps {
  user: User;
  onSearch: (query: string) => void;
  onFilter: (filter: string) => void;
}

const TopNav: React.FC<TopNavProps> = ({ user, onSearch, onFilter }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-blue-100 px-4 py-3 shadow-sm flex items-center justify-between gap-4">
      {/* Search Bar */}
      <div className="flex-1 max-w-xl relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
        <input
          type="text"
          placeholder="Search chats, tasks, activities..."
          className="w-full bg-slate-50 border border-slate-200 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {/* Filter Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setShowFilterMenu(!showFilterMenu)}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors relative"
          >
            <Filter className="w-5 h-5 text-slate-600" />
          </button>
          
          {showFilterMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-100 rounded-xl shadow-xl z-50 py-1 overflow-hidden animate-in fade-in slide-in-from-top-2">
              <button onClick={() => onFilter('unread')} className="w-full px-4 py-2.5 text-left text-sm hover:bg-slate-50 flex items-center gap-3">
                <Bell className="w-4 h-4 text-blue-500" /> Unread Messages
              </button>
              <button onClick={() => onFilter('meetings')} className="w-full px-4 py-2.5 text-left text-sm hover:bg-slate-50 flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-blue-100 flex items-center justify-center text-[10px] text-blue-600 font-bold">M</div> Scheduled Meetings
              </button>
              <button onClick={() => onFilter('muted')} className="w-full px-4 py-2.5 text-left text-sm hover:bg-slate-50 flex items-center gap-3">
                <div className="w-4 h-4 text-slate-400">🔇</div> Muted Conversations
              </button>
            </div>
          )}
        </div>

        {/* User Profile Icon */}
        <div className="relative">
          <button 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 p-1 hover:bg-slate-100 rounded-full transition-colors"
          >
            <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover border-2 border-blue-500" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-100 rounded-xl shadow-xl z-50 py-2 overflow-hidden animate-in fade-in slide-in-from-top-2">
              <div className="px-4 py-3 border-b border-slate-50 mb-1">
                <p className="font-semibold text-slate-900 leading-none">{user.name}</p>
                <p className="text-xs text-slate-500 mt-1">{user.role} • {user.state} Region</p>
              </div>
              <button className="w-full px-4 py-2.5 text-left text-sm hover:bg-slate-50 flex items-center gap-3">
                <UserIcon className="w-4 h-4 text-slate-400" /> My Profile
              </button>
              <button className="w-full px-4 py-2.5 text-left text-sm hover:bg-slate-50 flex items-center gap-3">
                <Settings className="w-4 h-4 text-slate-400" /> Settings
              </button>
              <div className="border-t border-slate-50 mt-1">
                <button className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-3">
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopNav;
