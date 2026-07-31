import { Button } from '@/components/ui/button';
import { TypedWebSocketClient } from '@/lib/websocket';
import {
  ClientMessageSchema,
  ServerMessageSchema,
  type ServerMessage,
} from '@/lib/websocket/protocol';
import { createFileRoute, Link } from '@tanstack/solid-router';
import { createSignal, For, onCleanup, onMount, Show } from 'solid-js';

export const Route = createFileRoute('/_app/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [disabled, setDisabled] = createSignal(false);

  const [noteAdded, setNoteAdded] = createSignal<Extract<ServerMessage, { type: 'noteAdded' }>>();
  const [pageAdded, setPageAdded] = createSignal<Extract<ServerMessage, { type: 'pageAdded' }>>();
  const [messageAdded, setMessageAdded] = createSignal<ServerMessage>();
  const [error, setError] = createSignal<{
    raw: unknown;
    summary: string;
  }>();

  const data: { type: string; accessor: () => string }[] = [
    {
      type: 'Note',
      accessor: () => JSON.stringify(noteAdded(), null, 2),
    },
    {
      type: 'Page',
      accessor: () => JSON.stringify(pageAdded(), null, 2),
    },
    {
      type: 'Message',
      accessor: () => JSON.stringify(messageAdded(), null, 2),
    },
    {
      type: 'Error',
      accessor: () => JSON.stringify(error(), null, 2),
    },
  ];

  onMount(() => {
    const ws = new TypedWebSocketClient({
      url: 'ws://localhost:8080',
      clientSchema: ClientMessageSchema,
      serverSchema: ServerMessageSchema,
    });

    ws.connect();

    ws.on('noteAdded', (msg) => {
      setNoteAdded(msg);
    });

    ws.on('pageAdded', (msg) => {
      setPageAdded(msg);
    });

    ws.on('message', (msg) => {
      setMessageAdded(msg);
    });

    ws.on('invalidMessage', (msg) => {
      setError(msg);
    });

    ws.on('open', () => {
      console.log('WS connected!');
    });

    ws.on('close', (e) => {
      console.log('WS disconnected!', e);
    });

    ws.on('connectionError', (e) => {
      console.log('WS error!', e);
    });

    onCleanup(() => {
      ws.disconnect();
    });
  });

  return (
    <>
      <div class="flex gap-2">
        <Button intent="primary" size="lg" disabled={disabled()}>
          Primary
        </Button>
        <Button intent="secondary" size="md" onclick={() => setDisabled((p) => !p)}>
          Secondary
        </Button>
        <Button intent="outline" size="sm">
          Outline
        </Button>
        <Link to="/test">
          <Button intent="outline" size="sm">
            Get out!
          </Button>
        </Link>
      </div>
      <For each={data}>
        {(item) => (
          <>
            <h2>Latest {item.type}:</h2>
            <Show when={item.accessor()} fallback={<p class="text-muted-foreground">None</p>}>
              {(instance) => (
                <pre class="border-border bg-primary/25 min-h-96 max-w-fit min-w-1/2 rounded-lg border p-2 text-left">
                  {instance()}
                </pre>
              )}
            </Show>
          </>
        )}
      </For>

      {/* <For each={store.noteAdded}>
        {(note) => (
          <div class="grid-row-auto grid grid-cols-3 gap-2 p-2">
            <div>NoteId: {note.data.noteId}</div>
            <div>Description: {note.data.description}</div>
            <div>Timestamp: {note.data.timestamp.toLocaleString()}</div>
          </div>
        )}
      </For> */}
    </>
  );
}
