import { Button } from '@/components/ui/button';
import { createFileRoute } from '@tanstack/solid-router';
import { createSignal } from 'solid-js';

export const Route = createFileRoute('/_app/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [disabled, setDisabled] = createSignal(false);

  return (
    <>
      <Button intent="primary" size="lg" disabled={disabled()}>
        Primary
      </Button>
      <Button intent="secondary" size="md" onclick={() => setDisabled((p) => !p)}>
        Secondary
      </Button>
      <Button intent="outline" size="sm">
        Outline
      </Button>
    </>
  );
}
