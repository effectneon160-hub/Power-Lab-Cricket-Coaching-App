import React from 'react';
import { ChevronLeft, Heart, MessageSquare, Share2, Send } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
export default function PostDetailScreen() {
  const { goBack, screenProps } = useAppContext();
  const post = screenProps?.post;
  if (!post) return <div className="p-8 text-white">Post not found</div>;
  const comments = [
  {
    id: 1,
    user: 'David W.',
    avatar: 'https://i.pravatar.cc/150?u=david',
    time: '1h ago',
    text: 'Totally agree! The drills this week are intense but so helpful.'
  },
  {
    id: 2,
    user: 'Alex H.',
    avatar: 'https://i.pravatar.cc/150?u=alex',
    time: '45m ago',
    text: 'I found the weight transfer part tricky. Any tips?'
  },
  {
    id: 3,
    user: 'Sarah Jenkins',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    time: '10m ago',
    text: '@Alex H. Try widening your stance slightly, it gives a better base to push off from.',
    isCoach: true
  }];

  return (
    <div className="flex flex-col h-full bg-brand-dark">
      {/* Header */}
      <div className="h-14 flex items-center px-4 border-b border-brand-border bg-brand-surface z-10 shrink-0">
        <button
          onClick={goBack}
          className="p-2 -ml-2 text-white hover:text-brand-orange transition-colors">
          
          <ChevronLeft size={24} />
        </button>
        <span className="ml-2 font-medium text-white">Post</span>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-20">
        {/* Main Post */}
        <div className="p-4 border-b border-brand-border bg-brand-dark">
          <div className="flex items-center space-x-3 mb-4">
            <img
              src={post.user.avatar}
              alt=""
              className="w-12 h-12 rounded-full object-cover" />
            
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-white">
                  {post.user.name}
                </span>
                {post.user.badge &&
                <span className="px-1.5 py-0.5 bg-brand-orange/20 text-brand-orange text-[10px] font-bold rounded">
                    {post.user.badge}
                  </span>
                }
              </div>
              <span className="text-xs text-brand-muted">{post.time}</span>
            </div>
          </div>

          <p className="text-base text-brand-light leading-relaxed mb-4">
            {post.content}
          </p>

          {post.image &&
          <div className="rounded-xl overflow-hidden border border-brand-border mb-4">
              <img
              src={post.image}
              alt="Post attachment"
              className="w-full object-cover" />
            
            </div>
          }

          <div className="flex items-center space-x-6 text-brand-muted py-2 border-t border-brand-border/50">
            <button
              className={`flex items-center space-x-1.5 text-sm transition-colors ${post.isLiked ? 'text-red-500' : 'hover:text-white'}`}>
              
              <Heart size={20} fill={post.isLiked ? 'currentColor' : 'none'} />
              <span>{post.likes}</span>
            </button>
            <div className="flex items-center space-x-1.5 text-sm">
              <MessageSquare size={20} />
              <span>{post.comments}</span>
            </div>
            <button className="flex items-center space-x-1.5 text-sm hover:text-white transition-colors ml-auto">
              <Share2 size={20} />
            </button>
          </div>
        </div>

        {/* Comments Section */}
        <div className="p-4">
          <h3 className="text-sm font-semibold text-brand-muted mb-4">
            Comments
          </h3>
          <div className="space-y-4">
            {comments.map((comment) =>
            <div key={comment.id} className="flex space-x-3">
                <img
                src={comment.avatar}
                alt=""
                className="w-8 h-8 rounded-full shrink-0" />
              
                <div className="flex-1 bg-brand-surface rounded-2xl rounded-tl-none p-3 border border-brand-border">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-semibold text-white">
                        {comment.user}
                      </span>
                      {comment.isCoach &&
                    <span className="text-[10px] text-brand-orange font-bold">
                          Coach
                        </span>
                    }
                    </div>
                    <span className="text-[10px] text-brand-muted">
                      {comment.time}
                    </span>
                  </div>
                  <p className="text-sm text-brand-light">{comment.text}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Comment Input */}
      <div className="absolute bottom-0 inset-x-0 p-4 bg-brand-surface border-t border-brand-border z-20">
        <div className="flex items-center space-x-3">
          <img
            src="https://i.pravatar.cc/150?u=marcus"
            alt=""
            className="w-8 h-8 rounded-full" />
          
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Add a comment..."
              className="w-full bg-brand-dark border border-brand-border rounded-full py-2.5 pl-4 pr-10 text-sm text-white focus:outline-none focus:border-brand-orange" />
            
            <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-brand-orange hover:bg-brand-orange/10 rounded-full transition-colors">
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>);

}