
import React from 'react';
import { Chat } from '../types';
import { VolumeX, CheckCheck } from 'lucide-react';

interface ChatListProps {
  chats: Chat[];
  onChatSelect: (chat: Chat) => void;
}

const ChatList: React.FC<ChatListProps> = ({ chats, onChatSelect }) => {
  return (
    <div className="flex flex-col divide-y divide-slate-100">
      {chats.map((chat) => (
        <button
          key={chat.id}
          onClick={() => onChatSelect(chat)}
          className="flex items-center gap-3 p-4 hover:bg-slate-50 transition-colors text-left"
        >
          <div className="relative">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-sm ${
              chat.isGroup ? 'bg-gradient-to-br from-blue-500 to-indigo-600' : 'bg-gradient-to-br from-slate-400 to-slate-500'
            }`}>
              {chat.name.charAt(0)}
            </div>
            {chat.unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {chat.unreadCount}
              </span>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-slate-900 truncate flex items-center gap-1.5">
                {chat.name}
                {chat.isMuted && <VolumeX className="w-3 h-3 text-slate-400" />}
              </h3>
              <span className="text-[10px] text-slate-400 font-medium">12:30 PM</span>
            </div>
            <div className="flex items-center justify-between gap-2 mt-0.5">
              <p className="text-sm text-slate-500 truncate flex-1">{chat.lastMessage}</p>
              {!chat.unreadCount && <CheckCheck className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default ChatList;
