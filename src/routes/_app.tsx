import { createFileRoute, Outlet } from '@tanstack/solid-router';

export const Route = createFileRoute('/_app')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div class="bg-background min-h-screen p-4 antialiased">
      <div class="border-border bg-card flex h-96 gap-4 rounded-xl border p-4 shadow-sm">
        <Outlet />
      </div>
    </div>
  );
}
