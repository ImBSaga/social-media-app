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
    <Card onClick={() => router.push(`/post/${item.id}`)} className="w-full">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="relative h-10 w-10 rounded-full overflow-hidden bg-muted">
            {item.author.avatarUrl ? (
              <Image
                src={item.author.avatarUrl}
                alt={item.author.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full w-full bg-primary/10 text-primary font-semibold">
                {item.author.name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          {/* Author Info */}
          <div className="flex-1">
            <p className="font-semibold text-sm">{item.author.name}</p>
            <p className="text-xs text-muted-foreground">
              @{item.author.username} •{' '}
              {formatDistanceToNow(new Date(item.createdAt), {
                addSuffix: true,
              })}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 px-0">
        {/* Post Image */}
        <div className="relative w-full aspect-square bg-muted">
          <Image
            src={item.imageUrl}
            alt={item.caption || 'Post image'}
            fill
            className="object-cover"
          />
        </div>

        {/* Engagement Stats */}
        <div className="flex items-center gap-4 px-6">
          <div className="flex items-center gap-1.5">
            <Heart
              className={`h-5 w-5 ${item.likedByMe ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`}
            />
            <span className="text-sm font-medium">{item.likeCount}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MessageCircle className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm font-medium">{item.commentCount}</span>
          </div>
        </div>

        {/* Caption */}
        {item.caption && (
          <div className="px-6">
            <p className="text-sm">
              <span className="font-semibold">{item.author.username}</span>{' '}
              {item.caption}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
