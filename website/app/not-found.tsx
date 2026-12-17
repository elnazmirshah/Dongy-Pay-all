import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Nav } from "@/components/landing/Nav";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main-content" className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-3xl items-center px-6 py-24">
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
            404
          </p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            Page not found.
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground md:text-lg">
            The link you followed may be broken, or the page may have moved.
          </p>
          <Link
            href="/"
            className="btn-premium inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
          >
            <ArrowLeft size={16} strokeWidth={2} />
            Back to home
          </Link>
        </div>
      </main>
    </>
  );
}
