import { SkeletonCard } from '@/components/ui/Skeleton';

export default function Loading() {
  return (
    <div className="container py-16">
      <div className="h-10 w-64 bg-gray-200 dark:bg-gray-700 rounded-lg mb-8 animate-pulse" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
}
