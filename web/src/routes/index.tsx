import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ExternalLinkIcon, RefreshCwIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { POCKETBASE_URL } from "#/lib/pocketbase";
import { pbHealthQueryOptions, pbHelloQueryOptions } from "#/lib/queries";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const healthQuery = useQuery(pbHealthQueryOptions());
  const helloQuery = useQuery(pbHelloQueryOptions());

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-6 p-8">
      <header className="space-y-2">
        <div className="flex items-center gap-2">
          <h1 className="text-3xl font-bold tracking-tight">
            PocketBase + TanStack Start
          </h1>
          <Badge variant="secondary">shadcn/ui</Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          Go PocketBase <code>v0.42.3</code> backend + TanStack Start, TanStack
          Query &amp; shadcn/ui frontend.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Backend Connection</CardTitle>
          <CardDescription>
            Live status from your Go PocketBase instance
          </CardDescription>
          <CardAction>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                healthQuery.refetch();
                helloQuery.refetch();
              }}
            >
              <RefreshCwIcon />
              Refresh
            </Button>
          </CardAction>
        </CardHeader>

        <CardContent className="space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">PocketBase URL</span>
            <code className="rounded bg-muted px-2 py-0.5 text-xs">
              {POCKETBASE_URL}
            </code>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Health Check</span>
            {healthQuery.isPending ? (
              <Badge variant="secondary">Checking...</Badge>
            ) : healthQuery.isError ? (
              <Badge variant="destructive">
                Offline ({healthQuery.error.message})
              </Badge>
            ) : (
              <Badge variant="default">OK — {healthQuery.data.message}</Badge>
            )}
          </div>

          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">
              Custom Go Route (/api/hello)
            </span>
            {helloQuery.isPending ? (
              <Badge variant="secondary">Loading...</Badge>
            ) : helloQuery.isError ? (
              <Badge variant="destructive">Unavailable</Badge>
            ) : (
              <span className="font-medium">{helloQuery.data.message}</span>
            )}
          </div>
        </CardContent>

        <CardFooter className="justify-between text-xs text-muted-foreground">
          <span>Admin Dashboard</span>
          <Button variant="link" size="xs" asChild>
            <a href={`${POCKETBASE_URL}/_/`} target="_blank" rel="noreferrer">
              {POCKETBASE_URL}/_/
              <ExternalLinkIcon />
            </a>
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
