import { Skeleton } from "@/components/ui/skeleton";

export function BookGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="min-w-0" aria-hidden="true">
          <Skeleton className="aspect-[2/3] w-full rounded-xl" />
          <Skeleton className="mt-3 h-4 w-4/5 rounded" />
          <Skeleton className="mt-2 h-3 w-1/2 rounded" />
          <Skeleton className="mt-3 h-3 w-3/4 rounded" />
        </div>
      ))}
    </>
  );
}
