import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const COURSE_URL = "https://joinplank.com/ai-fde-course";
const REPO_URL = "https://github.com/mannyconley-source/plank-fde-training";

const highlights = [
  {
    title: "One project",
    description: "WorkBot, an enterprise workflow platform.",
    body: "Day 1 scaffolds it and every day after adds to it. There are no per-day folders: the project is the deliverable.",
  },
  {
    title: "Verified daily",
    description: "Small commits, honest messages.",
    body: "At the end of each day, Plank reads this repository and checks that the new commits are broadly that day's work.",
  },
  {
    title: "Built in public",
    description: "Every verified day goes on your profile.",
    body: "Your public profile lists what you shipped each day and the skills it added.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-12 px-6 py-24">
      <section className="flex flex-col gap-6">
        <p className="text-sm font-medium text-muted-foreground">
          Plank AI FDE Course
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          WorkBot
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          An enterprise workflow platform, built one day at a time as the course
          project for Plank&apos;s AI FDE course.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button
            size="lg"
            nativeButton={false}
            render={
              <a href={COURSE_URL} target="_blank" rel="noopener noreferrer" />
            }
          >
            Course page
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={
              <a href={REPO_URL} target="_blank" rel="noopener noreferrer" />
            }
          >
            Source on GitHub
          </Button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {highlights.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              {item.body}
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  );
}
