import { createFileRoute, Link } from '@tanstack/solid-router';

export const Route = createFileRoute('/test')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <p>Hello "/test"!</p>
      <Link to="/">Get back</Link>
    </div>
  );
}
