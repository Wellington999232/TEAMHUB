
import React from 'react';
import { Community } from '../types';
import { Info, Users, ArrowRight } from 'lucide-react';

interface CommunitiesViewProps {
  communities: Community[];
}

const CommunitiesView: React.FC<CommunitiesViewProps> = ({ communities }) => {
  return (
    <div className="p-4 space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-black text-slate-900">Communities</h1>
        <p className="text-sm text-slate-500">Join the conversation with your specialized team.</p>
      </div>

      <div className="grid gap-6">
        {communities.map((community) => (
          <div key={community.id} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-all group flex flex-col md:flex-row">
            <div className="h-40 md:h-auto md:w-1/3 relative">
              <img src={community.image} alt={community.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4 md:hidden">
                <span className="text-white text-xs font-bold uppercase tracking-wider">{community.purpose}</span>
              </div>
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="hidden md:block mb-1">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      community.purpose === 'CLINICAL' ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'
                    }`}>
                      {community.purpose}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors">{community.name}</h3>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-100 px-2 py-1 rounded-lg">
                  <Users className="w-3.5 h-3.5 text-slate-500" />
                  <span className="text-xs font-bold text-slate-700">{community.memberCount}</span>
                </div>
              </div>

              <p className="text-sm text-slate-600 mb-4 line-clamp-2">{community.description}</p>

              <div className="bg-slate-50 rounded-xl p-3 mb-4 border border-slate-100 flex gap-3">
                <Info className="w-5 h-5 text-blue-500 shrink-0" />
                <div className="text-[11px] text-slate-500 leading-relaxed italic">
                  <strong>Guidelines:</strong> {community.guidelines}
                </div>
              </div>

              <div className="mt-auto flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <img key={i} src={`https://picsum.photos/seed/${community.id}${i}/40`} className="w-6 h-6 rounded-full border-2 border-white object-cover" />
                  ))}
                  <div className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[8px] font-bold text-slate-600">+12</div>
                </div>
                <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-bold shadow-md hover:bg-blue-700 active:scale-95 transition-all">
                  Enter Community <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommunitiesView;
