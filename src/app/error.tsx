"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="flex min-h-[88svh] items-center bg-carbon pt-24">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <p className="label text-earth">Something went wrong</p>
        <h1 className="display display-lg mt-4">We dropped a stitch.</h1>
        <p className="mt-6 max-w-md text-lg text-bone/75">The page couldn&apos;t be loaded. Try again — if it keeps happening, head back home.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={reset} className="btn btn-bone">
            <span>Try again</span>
          </button>
          <Link href="/" className="btn btn-line-bone">
            <span>Back to home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
