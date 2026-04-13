"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 className="text-xl font-bold text-[#173f65]">Something went wrong</h1>
      <p className="mt-2 text-sm text-[#173f65]/80">{error.message || "Unknown error"}</p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 rounded-xl bg-[#173f65] px-6 py-3 text-sm font-semibold text-white"
      >
        Try again
      </button>
    </div>
  );
}
