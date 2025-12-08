import { Skeleton } from '@/components/ui/atoms/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/molecules/card';

export function FeedSkeleton() {
  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          {/* Avatar Skeleton */}
          <Skeleton className="h-10 w-10 rounded-full" />

          {/* Author Info Skeleton */}
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-40" />
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 px-0">
        {/* Post Image Skeleton */}
        <Skeleton className="w-full aspect-square" />

        {/* Engagement Stats Skeleton */}
        <div className="flex items-center gap-4 px-6">
          <Skeleton className="h-5 w-12" />
          <Skeleton className="h-5 w-12" />
        </div>

        {/* Caption Skeleton */}
        <div className="px-6 space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </CardContent>
    </Card>
  );
}
