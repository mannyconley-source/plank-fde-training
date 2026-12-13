import { commit } from "@/lib/config";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between px-6 py-4 text-sm text-muted-foreground">
        <span>WorkBot</span>
        <span>
          Commit <code className="font-mono">{commit}</code>
        </span>
      </div>
    </footer>
  );
}
