'use client';

import type { ErrorCardProps } from '@/types/global.type';
import ErrorCard from '@/components/ui/organisms/ErrorCard';

export default function Error({ message, onRetry }: ErrorCardProps) {
  return <ErrorCard message={message} onRetry={onRetry} />;
}
