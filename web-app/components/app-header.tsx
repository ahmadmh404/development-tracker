import { Suspense } from "react";

import { ThemeToggle } from "./theme-toggle";
import { AppBreadcrumb } from "./app-breadcrumb";
import { SearchInput } from "./search/search-input";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { currentSession } from "@/lib/auth/current-session";
import { UserButton } from "./users/usre-button";
import { Button } from "./ui/button";
import Link from "next/link";

export function AppHeader() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AppHeaderSuspense />
    </Suspense>
  );
}

async function AppHeaderSuspense() {
  const session = await currentSession({ allData: true });

  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b border-border bg-background/95 px-4 backdrop-blur supports-backdrop-filter:bg-background/60">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />
      <AppBreadcrumb items={[]} />
      <div className="flex flex-1 items-center justify-end gap-4">
        <SearchInput />
        <ThemeToggle />

        {session?.user == null ? (
          <Button
            variant={"outline"}
            className="bg-foreground! text-background! hover:bg-background! hover:text-foreground!">
            <Link href={`/sign-in`}>Sign In</Link>
          </Button>
        ) : (
          <UserButton
            user={{ ...session.user, image: session.user.image ?? "" }}
          />
        )}
      </div>
    </header>
  );
}
