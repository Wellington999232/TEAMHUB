
import React, { useState, useMemo } from 'react';
import TopNav from './components/TopNav';
import BottomNav from './components/BottomNav';
import ChatList from './components/ChatList';
import CommunitiesView from './components/CommunitiesView';
import ActivityView from './components/ActivityView';
import { CURRENT_USER, MOCK_CHATS, MOCK_COMMUNITIES, MOCK_TASKS, MOCK_ACTIVITIES } from './constants';
import { ViewType, Role, Chat, Task, Activity } from './types';
import { Plus, X, Search, Bell, Star, Calendar, Users, Trophy } from 'lucide-react';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('CHAT');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [showAdminModal, setShowAdminModal] = useState(false);

  // Filter Logic
  const filteredChats = useMemo(() => {
    let list = MOCK_CHATS;
    if (searchQuery) {
      list = list.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    if (activeFilter === 'unread') {
      list = list.filter(c => c.unreadCount > 0);
    }
    if (activeFilter === 'muted') {
      list = list.filter(c => c.isMuted);
    }
    return list;
  }, [searchQuery, activeFilter]);

  const filteredTasks = useMemo(() => {
    if (!searchQuery) return MOCK_TASKS;
    return MOCK_TASKS.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.description.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [searchQuery]);

  const filteredActivities = useMemo(() => {
    if (!searchQuery) return MOCK_ACTIVITIES;
    return MOCK_ACTIVITIES.filter(a => a.title.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [searchQuery]);

  const savedItems = useMemo(() => {
    const tasks = MOCK_TASKS.filter(t => t.isSaved);
    const activities = MOCK_ACTIVITIES.filter(a => a.isSaved);
    return { tasks, activities };
  }, []);

  const renderContent = () => {
    switch (activeView) {
      case 'CHAT':
        return (
          <div className="animate-in fade-in duration-300">
             <div className="bg-blue-600 p-6 pb-24 -mb-20">
               <h1 className="text-3xl font-black text-white">Messages</h1>
               <p className="text-blue-100 text-sm mt-1">Stay connected with your multi-state team.</p>
             </div>
             <div className="bg-white rounded-t-[3rem] min-h-screen relative shadow-[0_-12px_40px_rgba(0,0,0,0.1)]">
               <div className="p-6 flex gap-4 overflow-x-auto no-scrollbar">
                  <div className="flex flex-col items-center gap-2 shrink-0 group">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-blue-50 border-2 border-dashed border-blue-200 flex items-center justify-center text-blue-400 group-hover:border-blue-500 group-hover:text-blue-600 transition-all cursor-pointer">
                      <Plus className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-black text-slate-500 uppercase">New</span>
                  </div>
                  {MOCK_CHATS.map(chat => (
                    <div key={chat.id} className="flex flex-col items-center gap-2 shrink-0">
                      <div className="w-16 h-16 rounded-[1.5rem] bg-slate-100 overflow-hidden border-2 border-white shadow-md relative">
                        <img src={`https://picsum.photos/seed/${chat.id}/100`} className="w-full h-full object-cover" alt="" />
                        <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                      </div>
                      <span className="text-[11px] font-black text-slate-600 max-w-[64px] truncate">{chat.name.split(' ')[0]}</span>
                    </div>
                  ))}
               </div>
               <div className="px-2">
                <ChatList chats={filteredChats} onChatSelect={(chat) => console.log('Select chat:', chat.name)} />
               </div>
             </div>
          </div>
        );
      case 'COMMUNITIES':
        return <CommunitiesView communities={MOCK_COMMUNITIES} />;
      case 'ACTIVITY':
        return <ActivityView tasks={filteredTasks} activities={filteredActivities} />;
      case 'SAVED':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <Star className="w-8 h-8 text-orange-500 fill-orange-500" /> Bookmarks
            </h1>
            <ActivityView tasks={savedItems.tasks} activities={savedItems.activities} />
            {savedItems.tasks.length === 0 && savedItems.activities.length === 0 && (
              <div className="flex flex-col items-center justify-center py-32 text-slate-300">
                <BookmarkIcon className="w-16 h-16 mb-4 opacity-10" />
                <p className="font-bold">No bookmarks yet</p>
                <p className="text-xs">Save tasks and messages to see them here.</p>
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#F8FAFC]">
      <TopNav 
        user={CURRENT_USER} 
        onSearch={setSearchQuery} 
        onFilter={(f) => setActiveFilter(f === activeFilter ? null : f)} 
      />
      
      <main className="flex-1 overflow-y-auto pb-32">
        {renderContent()}
      </main>

      <BottomNav 
        activeView={activeView} 
        onViewChange={setActiveView} 
        userRole={CURRENT_USER.role}
        onAdminAction={() => setShowAdminModal(true)}
      />

      {/* Admin Quick Action Modal */}
      {showAdminModal && (
        <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-md" onClick={() => setShowAdminModal(false)}></div>
          <div className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10">
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Operations Hub</h2>
                  <p className="text-sm text-slate-500 font-medium">Manage your multi-state team</p>
                </div>
                <button onClick={() => setShowAdminModal(false)} className="p-3 bg-slate-100 hover:bg-slate-200 rounded-2xl transition-all">
                  <X className="w-6 h-6 text-slate-600" />
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <button className="flex flex-col items-center gap-3 p-6 bg-blue-50 hover:bg-blue-100 rounded-[2rem] transition-all group border border-blue-100/50">
                  <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform">
                    <Plus className="w-7 h-7" />
                  </div>
                  <span className="text-sm font-black text-blue-700 text-center">New Task</span>
                </button>
                <button className="flex flex-col items-center gap-3 p-6 bg-emerald-50 hover:bg-emerald-100 rounded-[2rem] transition-all group border border-emerald-100/50">
                  <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:-rotate-3 transition-transform">
                    <Bell className="w-7 h-7" />
                  </div>
                  <span className="text-sm font-black text-emerald-700 text-center">Blast Notice</span>
                </button>
                <button className="flex flex-col items-center gap-3 p-6 bg-indigo-50 hover:bg-indigo-100 rounded-[2rem] transition-all group border border-indigo-100/50">
                  <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform">
                    <Calendar className="w-7 h-7" />
                  </div>
                  <span className="text-sm font-black text-indigo-700 text-center">Event Sync</span>
                </button>
                <button className="flex flex-col items-center gap-3 p-6 bg-amber-50 hover:bg-amber-100 rounded-[2rem] transition-all group border border-amber-100/50">
                  <div className="w-14 h-14 bg-amber-600 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:-rotate-3 transition-transform">
                    <Trophy className="w-7 h-7" />
                  </div>
                  <span className="text-sm font-black text-amber-700 text-center">New Reward</span>
                </button>
              </div>
            </div>
            
            <div className="bg-slate-50 p-8 flex items-center justify-between border-t border-slate-100">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-md">
                    <Trophy className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-900">Leaderboard Stats</p>
                    <p className="text-xs text-slate-500 font-bold">12 Staff reached Gold tier today</p>
                  </div>
               </div>
               <button className="text-xs font-black text-blue-600 hover:text-blue-700 uppercase tracking-widest bg-blue-50 px-4 py-2 rounded-xl transition-all">Report</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;

// Helper Icons
function BookmarkIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
    </svg>
  );
}
