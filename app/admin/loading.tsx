export default function AdminLoading() {
  return (
    <div className="min-h-screen bg-[#F6F5F0] p-6 sm:p-8 animate-pulse">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="h-10 w-60 rounded-xl bg-ivory-deep" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="h-28 rounded-2xl border border-hairline bg-white p-5"
            />
          ))}
        </div>
        <div className="h-72 rounded-2xl border border-hairline bg-white" />
      </div>
    </div>
  );
}
