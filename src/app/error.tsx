"use client";
export default function StoreError({ reset }: { error: Error; reset: () => void }) {
  return <main className="mx-auto w-full max-w-4xl space-y-4 p-6">
    <h1 className="text-2xl font-bold">Could not load this page</h1>
    <p>Please try again.</p>
    <button onClick={reset} className="rounded bg-black px-4 py-2 text-white">Try again</button>
  </main>;
}
