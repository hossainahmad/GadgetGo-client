export default function Loading() {
  return (
    <div className="container-gg py-20">
      <div className="animate-pulse space-y-4">
        <div className="h-4 w-24 rounded-full bg-muted" />
        <div className="h-9 w-72 rounded-lg bg-muted" />
        <div className="h-4 w-full max-w-md rounded-full bg-muted" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="card-gg overflow-hidden">
              <div className="aspect-[4/3] bg-muted" />
              <div className="space-y-2.5 p-5">
                <div className="h-3 w-20 rounded-full bg-muted" />
                <div className="h-5 w-3/4 rounded-md bg-muted" />
                <div className="h-4 w-1/3 rounded-full bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}
