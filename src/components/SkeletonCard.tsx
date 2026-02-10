export default function SkeletonCard() {
  return (
    <div className="bg-white border-2 border-slate-blue-100 rounded-2xl p-6 animate-pulse">
      <div className="w-12 h-12 bg-slate-blue-100 rounded-lg mb-4"></div>
      <div className="w-20 h-5 bg-slate-blue-100 rounded-full mb-3"></div>
      <div className="w-full h-6 bg-slate-blue-100 rounded mb-2"></div>
      <div className="w-3/4 h-4 bg-slate-blue-100 rounded mb-4"></div>
      <div className="w-1/2 h-4 bg-slate-blue-100 rounded"></div>
    </div>
  );
}
