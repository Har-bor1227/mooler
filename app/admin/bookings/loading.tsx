export default function Loading() {
  return (
    <div className="space-y-5 pb-10">
      <div className="animate-pulse">
        <div className="h-3 w-28 rounded-full bg-black/10" />

        <div className="mt-3 h-12 w-52 rounded-2xl bg-black/[0.06]" />

        <div className="mt-3 h-4 w-64 rounded-full bg-black/[0.05]" />
      </div>

      <div className="h-40 animate-pulse rounded-[1.5rem] bg-white" />

      <div className="grid gap-3 xl:grid-cols-2">
        {Array.from({
          length: 4,
        }).map((_, index) => (
          <div
            key={index}
            className="h-52 animate-pulse rounded-[1.5rem] bg-white"
          />
        ))}
      </div>
    </div>
  );
}