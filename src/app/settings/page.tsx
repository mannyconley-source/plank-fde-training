import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { commit, environment } from "@/lib/config";

export const metadata: Metadata = {
  title: "Settings · WorkBot",
};

const environmentVariant = {
  production: "default",
  preview: "secondary",
} as const;

export default function SettingsPage() {
  const variant =
    environmentVariant[environment as keyof typeof environmentVariant] ??
    "outline";

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Deployment</CardTitle>
          <CardDescription>Where this build is running.</CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-3">
            <dt className="text-muted-foreground">Environment</dt>
            <dd>
              <Badge variant={variant}>{environment}</Badge>
            </dd>
            <dt className="text-muted-foreground">Commit</dt>
            <dd className="font-mono">{commit}</dd>
          </dl>
        </CardContent>
      </Card>
    </main>
  );
}
