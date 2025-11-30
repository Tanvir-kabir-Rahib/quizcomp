"use client";

interface FullscreenLoaderProps {
  message?: string;
  subtitle?: string;
}

export function FullscreenLoader({
  message = "Loading...",
  subtitle = "Please wait for the admin to release the question",
}: FullscreenLoaderProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-4 border-gray-700" />
          <div
            className="absolute inset-0 rounded-full border-4 border-[#f37e14] border-t-transparent animate-spin"
            aria-hidden="true"
          />
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold text-white">{message}</p>
          <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}
