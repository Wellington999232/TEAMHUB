
import React from 'react';
import { MessageSquare, Users, Calendar, Bookmark, Plus } from 'lucide-react';
import { ViewType, Role } from '../types';

interface BottomNavProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  userRole: Role;
  onAdminAction?: () => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeView, onViewChange, userRole, onAdminAction }) => {
  const tabs = [
    { id: 'CHAT', icon: MessageSquare, label: 'Chat' },
    { id: 'COMMUNITIES', icon: Users, label: 'Communities' },
    { id: 'ACTIVITY', icon: Calendar, label: 'Activity' },
    { id: 'SAVED', icon: Bookmark, label: 'Saved' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-blue-50 px-2 py-2 flex items-center justify-around z-50 pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeView === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onViewChange(tab.id as ViewType)}
            className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
              isActive ? 'text-blue-600 scale-110' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <div className={`p-1.5 rounded-lg ${isActive ? 'bg-blue-50' : ''}`}>
              <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={`text-[10px] font-medium mt-1 ${isActive ? 'opacity-100' : 'opacity-80'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}

      {userRole === Role.ADMIN && onAdminAction && (
        <button
          onClick={onAdminAction}
          className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all -mt-12 border-4 border-white active:scale-95"
          title="Create New Content"
        >
          <Plus className="w-6 h-6" />
        </button>
      )}
    </nav>
  );
};

export default BottomNav;
