
import React, { useState } from 'react';
import { Task, Activity, User } from '../types';
import { Calendar, List, Clock, Trophy, MapPin, Link as LinkIcon, CheckCircle2, ChevronRight, Bookmark, Zap, Trophy as TrophyIcon } from 'lucide-react';
import LeaderboardView from './LeaderboardView';
import { MOCK_STAFF } from '../constants';

interface ActivityViewProps {
  tasks: Task[];
  activities: Activity[];
}

const ActivityView: React.FC<ActivityViewProps> = ({ tasks, activities }) => {
  const [viewMode, setViewMode] = useState<'LIST' | 'CALENDAR' | 'LEADERBOARD'>('LIST');
  const [filter, setFilter] = useState<'ALL' | 'TASKS' | 'MEETINGS'>('ALL');

  return (
    <div className="p-4 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex bg-slate-100 p-1 rounded-xl w-full sm:w-auto">
          <button 
            onClick={() => setViewMode('LIST')}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${viewMode === 'LIST' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
          >
            <List className="w-4 h-4" /> List
          </button>
          <button 
            onClick={() => setViewMode('CALENDAR')}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${viewMode === 'CALENDAR' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
          >
            <Calendar className="w-4 h-4" /> Calendar
          </button>
          <button 
            onClick={() => setViewMode('LEADERBOARD')}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${viewMode === 'LEADERBOARD' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
          >
            <TrophyIcon className="w-4 h-4" /> Rankings
          </button>
        </div>

        {viewMode !== 'LEADERBOARD' && (
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs font-bold text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          >
            <option value="ALL">All Types</option>
            <option value="TASKS">Tasks Only</option>
            <option value="MEETINGS">Meetings Only</option>
          </select>
        )}
      </div>

      <div className="space-y-4">
        {viewMode === 'LEADERBOARD' ? (
          <LeaderboardView staff={MOCK_STAFF} />
        ) : (
          <>
            {/* Tasks Section */}
            {(filter === 'ALL' || filter === 'TASKS') && (
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    Active Tasks <span className="text-xs font-bold bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">{tasks.length}</span>
                  </h2>
                </div>
                <div className="grid gap-4">
                  {tasks.map(task => (
                    <div key={task.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden">
                      {task.status === 'COMPLETED' && (
                        <div className="absolute top-0 right-0 w-20 h-20">
                          <div className="absolute top-2 right-[-25px] rotate-45 bg-green-500 text-white text-[8px] font-black px-8 py-1 uppercase shadow-sm">Done</div>
                        </div>
                      )}
                      
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1.5">
                            <h3 className="font-black text-slate-900 group-hover:text-blue-600 transition-colors">{task.title}</h3>
                            {task.isSaved && <Bookmark className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />}
                          </div>
                          <p className="text-sm text-slate-500 line-clamp-2 mb-4 leading-relaxed">{task.description}</p>
                          
                          <div className="flex flex-wrap gap-2 items-center">
                            <div className="flex items-center gap-1.5 bg-slate-50 text-slate-600 px-2.5 py-1.5 rounded-lg text-[10px] font-black border border-slate-100 uppercase tracking-tight">
                              <Clock className="w-3.5 h-3.5 text-red-500" /> 
                              Due {task.deadline.toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-1.5 bg-blue-50 text-blue-700 px-2.5 py-1.5 rounded-lg text-[10px] font-black border border-blue-100 uppercase tracking-tight">
                              <Zap className="w-3.5 h-3.5" /> 
                              +{task.xpReward} XP
                            </div>
                            {task.reward && (
                              <div className="flex items-center gap-1.5 bg-amber-50 text-amber-700 px-2.5 py-1.5 rounded-lg text-[10px] font-black border border-amber-100 uppercase tracking-tight">
                                <Trophy className="w-3.5 h-3.5" /> 
                                {task.reward}
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex flex-col items-center gap-2 shrink-0">
                          <button className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-sm ${task.status === 'COMPLETED' ? 'bg-green-100 text-green-600' : 'bg-slate-50 text-slate-300 hover:bg-green-50 hover:text-green-500 active:scale-95'}`}>
                            <CheckCircle2 className="w-7 h-7" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Activities Section */}
            {(filter === 'ALL' || filter === 'MEETINGS') && (
              <section className="pt-4">
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2 mb-4">
                  Upcoming Schedule <span className="text-xs font-bold bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">{activities.length}</span>
                </h2>
                <div className="grid gap-4">
                  {activities.map(activity => (
                    <div key={activity.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow relative">
                      <div className={`h-1.5 w-full ${activity.type === 'ONLINE' ? 'bg-blue-500' : 'bg-emerald-500'}`}></div>
                      <div className="p-4 flex gap-4">
                        <div className="flex flex-col items-center justify-center bg-slate-50 rounded-2xl px-3 py-2 min-w-[70px] border border-slate-100 shadow-inner">
                          <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{activity.startTime.toLocaleString('default', { month: 'short' })}</span>
                          <span className="text-2xl font-black text-slate-900 leading-none">{activity.startTime.getDate()}</span>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                             <h3 className="font-black text-slate-900 truncate pr-2">{activity.title}</h3>
                             {activity.xpReward && (
                               <div className="flex items-center gap-1 text-[10px] font-black text-blue-600 shrink-0">
                                  <Zap className="w-3 h-3" /> +{activity.xpReward} XP
                               </div>
                             )}
                          </div>
                          <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                              <Clock className="w-4 h-4 text-slate-400" />
                              {activity.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {activity.endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                            {activity.type === 'ONLINE' ? (
                              <a href={activity.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-blue-600 font-bold hover:underline bg-blue-50 px-3 py-2 rounded-xl border border-blue-100 w-fit">
                                <LinkIcon className="w-4 h-4" /> Join Virtual Meeting
                              </a>
                            ) : (
                              <div className="flex items-center gap-2 text-xs text-slate-600 font-bold bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 w-fit">
                                <MapPin className="w-4 h-4 text-slate-400" /> {activity.location}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ActivityView;
