'use client';

export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <h2 className="text-xl font-semibold mb-6">
        Loading Pokemon...
      </h2>

      <div className="flex gap-3">
        <span className="w-4 h-4 bg-pink-500 rounded-full animate-bounce"></span>
        <span className="w-4 h-4 bg-pink-500 rounded-full animate-bounce delay-150"></span>
        <span className="w-4 h-4 bg-pink-500 rounded-full animate-bounce delay-300"></span>
      </div>
    </div>
  );
}
