export function SkeletonCard() {
  return (
    <div className="card p-5 space-y-3">
      <div className="skeleton h-5 w-3/4" />
      <div className="skeleton h-4 w-1/2" />
      <div className="flex gap-2 mt-2">
        <div className="skeleton h-5 w-16 rounded-full" />
        <div className="skeleton h-5 w-16 rounded-full" />
        <div className="skeleton h-5 w-16 rounded-full" />
      </div>
      <div className="skeleton h-8 w-28 rounded-lg mt-3" />
    </div>
  );
}

export function SkeletonQuestion() {
  return (
    <div className="card p-6 space-y-4">
      <div className="skeleton h-4 w-20 rounded-full" />
      <div className="skeleton h-5 w-full" />
      <div className="skeleton h-5 w-5/6" />
      <div className="space-y-2 mt-4">
        {[1,2,3,4].map(i => (
          <div key={i} className="skeleton h-10 w-full rounded-xl" />
        ))}
      </div>
    </div>
  );
}

export default function SkeletonLoader({ count = 6, type = 'card' }) {
  const Component = type === 'question' ? SkeletonQuestion : SkeletonCard;
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Component key={i} />
      ))}
    </>
  );
}