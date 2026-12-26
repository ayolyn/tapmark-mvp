export default function DashboardLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-3 w-24 rounded-full bg-ivory-deep" />
          <div className="h-8 w-56 rounded-xl bg-ivory-deep" />
        </div>
        <div className="h-10 w-32 rounded-xl bg-ivory-deep" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-32 rounded-2xl border border-hairline bg-white p-5"
          >
            <div className="h-9 w-9 rounded-xl bg-ivory-deep" />
            <div className="mt-4 h-3 w-24 rounded bg-ivory-deep" />
            <div className="mt-2 h-7 w-16 rounded bg-ivory-deep" />
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-hairline bg-white p-6">
        <div className="h-5 w-44 rounded bg-ivory-deep" />
        <div className="mt-5 space-y-3">
          {[1, 2, 3].map((row) => (
            <div key={row} className="h-14 rounded-xl bg-ivory/80" />
          ))}
        </div>
      </div>
    </div>
  );
}
