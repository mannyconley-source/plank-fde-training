import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b">
        <div className="mx-auto flex w-full max-w-4xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            WorkBot
          </Link>
          <nav>
            <Link
              href="/settings"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Settings
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-8 px-6 py-24">
        <p className="max-w-2xl text-lg text-muted-foreground">
          WorkBot is an enterprise workflow platform: one place for a team to
          set up, run and keep track of the work it does every day. It is built
          a day at a time as the course project for Plank&apos;s AI FDE course.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link href="/settings" />}
          >
            Settings
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={<a href="/api/health" />}
          >
            Health check
          </Button>
        </div>
      </main>
    </div>
  );
}
