import React, { useState } from 'react';
import {
  ChevronLeft,
  Send,
  Search,
  Phone,
  Video,
  MoreVertical } from
'lucide-react';
import { useAppContext } from '../context/AppContext';
const chats = [
{
  id: 1,
  name: 'Coach Sarah',
  avatar: 'https://i.pravatar.cc/150?u=sarah',
  lastMsg: 'Keep your head still during the swing.',
  time: '10:42 AM',
  unread: 2,
  online: true
},
{
  id: 2,
  name: 'Power Hitters Group',
  avatar: 'https://i.pravatar.cc/150?u=group',
  lastMsg: 'Alex: Anyone joining the live session?',
  time: 'Yesterday',
  unread: 0,
  online: false
},
{
  id: 3,
  name: 'David Warner',
  avatar: 'https://i.pravatar.cc/150?u=david',
  lastMsg: 'Nice progress man!',
  time: 'Mon',
  unread: 0,
  online: true
}];

export default function ChatScreen() {
  const { goBack } = useAppContext();
  const [activeChat, setActiveChat] = useState<number | null>(null);
  if (activeChat) {
    const chat = chats.find((c) => c.id === activeChat);
    return (
      <div className="flex flex-col h-full bg-brand-dark">
        {/* Chat Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-brand-border bg-brand-surface z-10 shrink-0">
          <div className="flex items-center">
            <button
              onClick={() => setActiveChat(null)}
              className="p-2 -ml-2 mr-1 text-white hover:text-brand-orange transition-colors">
              
              <ChevronLeft size={24} />
            </button>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <img
                  src={chat?.avatar}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover" />
                
                {chat?.online &&
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-brand-green rounded-full border-2 border-brand-surface"></div>
                }
              </div>
              <div>
                <h2 className="font-semibold text-white text-sm">
                  {chat?.name}
                </h2>
                <p className="text-[10px] text-brand-muted">
                  {chat?.online ? 'Online' : 'Offline'}
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3 text-brand-muted">
            <button>
              <Phone size={18} />
            </button>
            <button>
              <Video size={18} />
            </button>
            <button>
              <MoreVertical size={18} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="flex justify-center">
            <span className="text-[10px] text-brand-muted bg-brand-surface px-2 py-1 rounded-full">
              Today
            </span>
          </div>

          <div className="flex space-x-2">
            <img
              src={chat?.avatar}
              alt=""
              className="w-8 h-8 rounded-full self-end" />
            
            <div className="bg-brand-surface border border-brand-border rounded-2xl rounded-bl-none p-3 max-w-[75%]">
              <p className="text-sm text-white">
                Hey Marcus! I reviewed your latest swing video.
              </p>
              <span className="text-[10px] text-brand-muted mt-1 block">
                10:40 AM
              </span>
            </div>
          </div>

          <div className="flex space-x-2">
            <img
              src={chat?.avatar}
              alt=""
              className="w-8 h-8 rounded-full self-end" />
            
            <div className="bg-brand-surface border border-brand-border rounded-2xl rounded-bl-none p-3 max-w-[75%]">
              <p className="text-sm text-white">
                Your weight transfer is much better, but keep your head still
                during the swing.
              </p>
              <span className="text-[10px] text-brand-muted mt-1 block">
                10:42 AM
              </span>
            </div>
          </div>

          <div className="flex justify-end space-x-2">
            <div className="bg-brand-orange rounded-2xl rounded-br-none p-3 max-w-[75%]">
              <p className="text-sm text-white">
                Thanks Coach! I'll work on that in today's drills.
              </p>
              <span className="text-[10px] text-white/70 mt-1 block text-right">
                10:45 AM
              </span>
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="p-4 bg-brand-surface border-t border-brand-border shrink-0">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 bg-brand-dark border border-brand-border rounded-full py-2.5 px-4 text-sm text-white focus:outline-none focus:border-brand-orange" />
            
            <button className="w-10 h-10 bg-brand-orange text-white rounded-full flex items-center justify-center shrink-0">
              <Send size={18} className="ml-1" />
            </button>
          </div>
        </div>
      </div>);

  }
  return (
    <div className="flex flex-col h-full bg-brand-dark">
      {/* Header */}
      <div className="pt-12 pb-4 px-6 bg-brand-surface border-b border-brand-border shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <button
              onClick={goBack}
              className="p-2 -ml-2 mr-2 text-white hover:text-brand-orange transition-colors">
              
              <ChevronLeft size={24} />
            </button>
            <h1 className="font-display text-2xl font-bold text-white">
              Messages
            </h1>
          </div>
        </div>

        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
          
          <input
            type="text"
            placeholder="Search messages..."
            className="w-full bg-brand-dark border border-brand-border rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-brand-orange" />
          
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {chats.map((chat) =>
        <button
          key={chat.id}
          onClick={() => setActiveChat(chat.id)}
          className="w-full flex items-center p-4 border-b border-brand-border/50 hover:bg-brand-surface transition-colors">
          
            <div className="relative mr-4 shrink-0">
              <img
              src={chat.avatar}
              alt=""
              className="w-12 h-12 rounded-full object-cover" />
            
              {chat.online &&
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-brand-green rounded-full border-2 border-brand-dark"></div>
            }
            </div>
            <div className="flex-1 text-left">
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-semibold text-white text-sm">
                  {chat.name}
                </h3>
                <span
                className={`text-[10px] ${chat.unread > 0 ? 'text-brand-orange font-bold' : 'text-brand-muted'}`}>
                
                  {chat.time}
                </span>
              </div>
              <p
              className={`text-sm truncate ${chat.unread > 0 ? 'text-white font-medium' : 'text-brand-muted'}`}>
              
                {chat.lastMsg}
              </p>
            </div>
            {chat.unread > 0 &&
          <div className="ml-3 w-5 h-5 bg-brand-orange rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                {chat.unread}
              </div>
          }
          </button>
        )}
      </div>
    </div>);

}