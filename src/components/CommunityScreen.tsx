import React from 'react';
import {
  MessageSquare,
  Heart,
  Share2,
  Plus,
  Image as ImageIcon } from
'lucide-react';
import { useAppContext } from '../context/AppContext';
const posts = [
{
  id: 1,
  user: {
    name: 'Sarah Jenkins',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    badge: 'Coach'
  },
  time: '2h ago',
  content:
  'Great session today! Remember, the key to a good cover drive is getting your head over the ball. Keep practicing those drills! 🏏🔥',
  image:
  'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  likes: 45,
  comments: 12,
  isLiked: true
},
{
  id: 2,
  user: {
    name: 'Tom Richards',
    avatar: 'https://i.pravatar.cc/150?u=tom',
    badge: 'Pro'
  },
  time: '5h ago',
  content:
  'Finally hit 10,000 points! The Week 4 drills really helped my pull shot. Thanks to everyone in the community for the tips.',
  likes: 128,
  comments: 24,
  isLiked: false
},
{
  id: 3,
  user: {
    name: 'Mike Chen',
    avatar: 'https://i.pravatar.cc/150?u=mike',
    badge: null
  },
  time: '1d ago',
  content:
  'Anyone else struggling with the medicine ball throws in Week 3? My core is on fire! 😅',
  likes: 32,
  comments: 15,
  isLiked: false
}];

export default function CommunityScreen() {
  const { navigate } = useAppContext();
  return (
    <div className="flex flex-col h-full bg-brand-dark relative">
      {/* Header */}
      <div className="pt-12 pb-4 px-6 bg-brand-surface border-b border-brand-border sticky top-0 z-20 flex justify-between items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">Lounge</h1>
          <p className="text-xs text-brand-muted">Power Hitters Community</p>
        </div>
        <button
          onClick={() => navigate('chat')}
          className="w-10 h-10 rounded-full bg-brand-dark border border-brand-border flex items-center justify-center text-white relative">
          
          <MessageSquare size={18} />
          <span className="absolute top-0 right-0 w-3 h-3 bg-brand-orange rounded-full border-2 border-brand-dark"></span>
        </button>
      </div>

      {/* Feed */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Create Post Prompt */}
        <div className="p-4 border-b border-brand-border bg-brand-dark">
          <div className="flex items-center space-x-3">
            <img
              src="https://i.pravatar.cc/150?u=marcus"
              alt=""
              className="w-10 h-10 rounded-full" />
            
            <div className="flex-1 bg-brand-surface border border-brand-border rounded-full px-4 py-2.5 text-sm text-brand-muted">
              Share your progress or ask a question...
            </div>
            <button className="p-2 text-brand-orange">
              <ImageIcon size={20} />
            </button>
          </div>
        </div>

        {/* Posts */}
        <div className="divide-y divide-brand-border">
          {posts.map((post) =>
          <div key={post.id} className="p-4 bg-brand-dark">
              {/* Post Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <img
                  src={post.user.avatar}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover" />
                
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-white text-sm">
                        {post.user.name}
                      </span>
                      {post.user.badge &&
                    <span className="px-1.5 py-0.5 bg-brand-orange/20 text-brand-orange text-[10px] font-bold rounded">
                          {post.user.badge}
                        </span>
                    }
                    </div>
                    <span className="text-xs text-brand-muted">
                      {post.time}
                    </span>
                  </div>
                </div>
              </div>

              {/* Post Content */}
              <div
              className="mb-3 cursor-pointer"
              onClick={() =>
              navigate('post', {
                post
              })
              }>
              
                <p className="text-sm text-brand-light leading-relaxed mb-3">
                  {post.content}
                </p>
                {post.image &&
              <div className="rounded-xl overflow-hidden border border-brand-border mb-3">
                    <img
                  src={post.image}
                  alt="Post attachment"
                  className="w-full h-48 object-cover" />
                
                  </div>
              }
              </div>

              {/* Post Actions */}
              <div className="flex items-center space-x-6 text-brand-muted">
                <button
                className={`flex items-center space-x-1.5 text-sm transition-colors ${post.isLiked ? 'text-red-500' : 'hover:text-white'}`}>
                
                  <Heart
                  size={18}
                  fill={post.isLiked ? 'currentColor' : 'none'} />
                
                  <span>{post.likes}</span>
                </button>
                <button
                onClick={() =>
                navigate('post', {
                  post
                })
                }
                className="flex items-center space-x-1.5 text-sm hover:text-white transition-colors">
                
                  <MessageSquare size={18} />
                  <span>{post.comments}</span>
                </button>
                <button className="flex items-center space-x-1.5 text-sm hover:text-white transition-colors ml-auto">
                  <Share2 size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* FAB */}
      <button className="absolute bottom-24 right-6 w-14 h-14 bg-brand-orange text-white rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(255,107,44,0.4)] active:scale-95 transition-transform z-30">
        <Plus size={24} strokeWidth={2.5} />
      </button>
    </div>);

}