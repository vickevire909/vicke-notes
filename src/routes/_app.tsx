import { createFileRoute, Outlet } from '@tanstack/solid-router';

export const Route = createFileRoute('/_app')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div class="bg-background text-primary-foreground min-h-screen p-2 antialiased">
      <div class="border-border bg-card flex flex-col gap-8 rounded-xl border p-2 shadow-sm">
        <Outlet />
      </div>
    </div>
  );
}
