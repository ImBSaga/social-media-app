'use client';

import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { Heart, MessageCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

// Types
import type { FeedItem } from '@/types/feed.type';

// Components
import { Card, CardContent, CardHeader } from '@/components/ui/molecules/card';

interface FeedCardProps {
  item: FeedItem;
}

export function FeedCard({ item }: FeedCardProps) {
  const router = useRouter();
  return (
    <Card 
      onClick={() => router.push(`/post/${item.id}`)} 
      className="w-full overflow-hidden border border-white/5 bg-zinc-950/40 backdrop-blur-md rounded-2xl transition-all duration-300 hover:border-white/10 hover:shadow-xl hover:shadow-indigo-500/5 cursor-pointer group"
    >
      <CardHeader className="pb-3 px-4 pt-4">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="relative h-9 w-9 rounded-full overflow-hidden p-[1px] bg-linear-to-br from-indigo-500 to-pink-500">
            <div className="relative h-full w-full rounded-full overflow-hidden bg-zinc-900">
              {item.author.avatarUrl ? (
                <Image
                  src={item.author.avatarUrl}
                  alt={item.author.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full w-full bg-zinc-800 text-zinc-300 text-xs font-bold">
                  {item.author.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
          </div>

          {/* Author Info */}
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-xs text-white truncate hover:underline">{item.author.name}</p>
            <p className="text-[10px] text-zinc-400 truncate">
              @{item.author.username} •{' '}
              {formatDistanceToNow(new Date(item.createdAt), {
                addSuffix: true,
              })}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 p-0">
        {/* Post Image */}
        <div className="relative w-full aspect-square bg-zinc-900 overflow-hidden">
          <Image
            src={item.imageUrl}
            alt={item.caption || 'Post image'}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>

        {/* Engagement Stats */}
        <div className="flex items-center gap-4 px-4 py-1">
          <div className="flex items-center gap-1.5 group/btn cursor-pointer">
            <div className="p-1.5 rounded-lg bg-white/0 group-hover/btn:bg-red-500/10 transition-colors">
              <Heart
                className={`h-4.5 w-4.5 transition-all group-hover/btn:scale-110 ${
                  item.likedByMe 
                    ? 'fill-red-500 text-red-500' 
                    : 'text-zinc-400 group-hover/btn:text-red-400'
                }`}
              />
            </div>
            <span className={`text-xs font-semibold transition-colors ${item.likedByMe ? 'text-red-400' : 'text-zinc-300'}`}>
              {item.likeCount}
            </span>
          </div>
          
          <div className="flex items-center gap-1.5 group/btn cursor-pointer">
            <div className="p-1.5 rounded-lg bg-white/0 group-hover/btn:bg-indigo-500/10 transition-colors">
              <MessageCircle className="h-4.5 w-4.5 text-zinc-400 group-hover/btn:text-indigo-400 transition-all group-hover/btn:scale-110" />
            </div>
            <span className="text-xs font-semibold text-zinc-300 transition-colors group-hover/btn:text-indigo-400">
              {item.commentCount}
            </span>
          </div>
        </div>

        {/* Caption */}
        {item.caption && (
          <div className="px-4 pb-4">
            <p className="text-xs text-zinc-200 leading-relaxed">
              <span className="font-bold text-white mr-1.5">@{item.author.username}</span>{' '}
              {item.caption}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

