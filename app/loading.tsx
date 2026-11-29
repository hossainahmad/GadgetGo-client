export default function Loading() {
  return (
    <div className="container-gg py-20">
      <div className="animate-pulse space-y-4">
        <div className="h-3 w-24 bg-muted" />
        <div className="h-8 w-72 bg-muted" />
        <div className="h-4 w-full max-w-md bg-muted" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="border border-border">
              <div className="aspect-[4/3] bg-muted" />
              <div className="space-y-2 p-4">
                <div className="h-2.5 w-20 bg-muted" />
                <div className="h-4 w-3/4 bg-muted" />
                <div className="h-3 w-1/3 bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}
