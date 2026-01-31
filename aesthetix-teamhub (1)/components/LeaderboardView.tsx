
import React from 'react';
import { User } from '../types';
import { Trophy, Medal, Crown, Star, TrendingUp, MapPin } from 'lucide-react';

interface LeaderboardViewProps {
  staff: User[];
}

const LeaderboardView: React.FC<LeaderboardViewProps> = ({ staff }) => {
  // Sort staff by XP descending
  const sortedStaff = [...staff].sort((a, b) => b.xp - a.xp);
  const topThree = sortedStaff.slice(0, 3);
  const theRest = sortedStaff.slice(3);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Hall of Fame / Staff of the Month Header */}
      <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Crown className="w-24 h-24 rotate-12" />
        </div>
        
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="bg-amber-400 text-amber-900 text-[10px] font-black px-3 py-1 rounded-full mb-3 uppercase tracking-widest shadow-lg">
            Staff of the Month
          </div>
          <div className="relative mb-3">
            <img 
              src={sortedStaff[0].avatar} 
              alt={sortedStaff[0].name} 
              className="w-24 h-24 rounded-full border-4 border-amber-400 object-cover shadow-2xl"
            />
            <div className="absolute -bottom-2 -right-2 bg-amber-400 p-2 rounded-full shadow-lg">
              <Crown className="w-5 h-5 text-amber-900" />
            </div>
          </div>
          <h2 className="text-xl font-black">{sortedStaff[0].name}</h2>
          <p className="text-blue-100 text-xs opacity-80 flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3" /> {sortedStaff[0].state} Region • Clinical Lead
          </p>
          <div className="mt-4 flex items-center gap-4">
             <div className="text-center">
                <p className="text-[10px] uppercase opacity-60 font-bold">Total XP</p>
                <p className="text-lg font-black">{sortedStaff[0].xp}</p>
             </div>
             <div className="w-px h-8 bg-white/20"></div>
             <div className="text-center">
                <p className="text-[10px] uppercase opacity-60 font-bold">Activities</p>
                <p className="text-lg font-black">42</p>
             </div>
          </div>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-3 gap-3">
        {topThree.map((user, index) => (
          <div key={user.id} className={`bg-white rounded-2xl p-3 border border-slate-100 shadow-sm flex flex-col items-center text-center relative ${index === 0 ? 'scale-105 z-10 ring-2 ring-amber-400' : ''}`}>
            <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-xs shadow-md ${
              index === 0 ? 'bg-amber-400' : index === 1 ? 'bg-slate-300' : 'bg-orange-400'
            }`}>
              {index + 1}
            </div>
            <img src={user.avatar} className="w-12 h-12 rounded-full mb-2 object-cover border-2 border-slate-50" />
            <p className="text-[10px] font-black text-slate-900 truncate w-full">{user.name.split(' ')[0]}</p>
            <p className="text-[10px] font-bold text-blue-600 mt-1">{user.xp} XP</p>
          </div>
        ))}
      </div>

      {/* Leaderboard List */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-50 flex items-center justify-between">
          <h3 className="font-black text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-500" /> Regional Rankings
          </h3>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Month to Date</span>
        </div>
        
        <div className="divide-y divide-slate-50">
          {sortedStaff.map((user, index) => (
            <div key={user.id} className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors">
              <span className={`w-6 text-center text-xs font-black ${index < 3 ? 'text-blue-600' : 'text-slate-300'}`}>
                {index + 1}
              </span>
              <div className="relative">
                <img src={user.avatar} className="w-10 h-10 rounded-xl object-cover" />
                {index === 0 && <Star className="absolute -top-1 -right-1 w-4 h-4 text-amber-400 fill-amber-400" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-900 truncate text-sm">{user.name}</p>
                <p className="text-[10px] text-slate-400 font-medium">{user.state} Region</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-black text-slate-900">{user.xp.toLocaleString()}</p>
                <p className="text-[10px] font-bold text-green-500 flex items-center justify-end gap-0.5">
                   <TrendingUp className="w-3 h-3" /> +12%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex items-center gap-4">
        <div className="bg-white p-2 rounded-xl shadow-sm">
          <Trophy className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <p className="text-sm font-bold text-blue-900">Next Award in 12 Days</p>
          <p className="text-xs text-blue-600">Complete 3 more tasks to reach Top 5!</p>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardView;
