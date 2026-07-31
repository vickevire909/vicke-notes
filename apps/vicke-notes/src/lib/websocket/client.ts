import type { StandardSchemaV1 } from '../standard-schema/spec';

// types

export interface Discriminated {
  type: string;
}

export type Listener<T> = (payload: T) => void;

type OffFn = () => void;

type ReservedEvents = 'message' | 'open' | 'close' | 'invalidMessage' | 'connectionError';

type ClientEvents<Message extends Discriminated> = {
  [K in Message['type'] | ReservedEvents]: K extends 'open'
    ? undefined
    : K extends 'close'
      ? { code: number; reason: string }
      : K extends 'invalidMessage'
        ? {
            raw: unknown;
            summary: string;
          }
        : K extends 'connectionError'
          ? Event
          : K extends 'message'
            ? Message
            : Extract<Message, { type: K }>;
};

// Emitter

class TypedEmitter<EventMap extends Record<string, unknown>> {
  private readonly listeners: Partial<{
    [K in keyof EventMap]: Set<Listener<EventMap[K]>>;
  }> = {};

  public on<K extends keyof EventMap>(eventType: K, fn: Listener<EventMap[K]>): OffFn {
    const set = (this.listeners[eventType] ??= new Set());
    set.add(fn);
    return () => set.delete(fn);
  }

  protected emit<K extends keyof EventMap>(eventType: K, payload: EventMap[K]): void {
    if (!this.listeners[eventType]) {
      return;
    }
    for (const listener of this.listeners[eventType]) {
      listener(payload);
    }
  }
}

// ws client

interface ClientProps<
  ServerSchema extends StandardSchemaV1<unknown, Discriminated>,
  ClientSchema extends StandardSchemaV1<unknown, Discriminated>,
> {
  url: string;
  serverSchema: ServerSchema;
  clientSchema: ClientSchema;
}

export class TypedWebSocketClient<
  ServerSchema extends StandardSchemaV1<unknown, Discriminated>,
  ClientSchema extends StandardSchemaV1<unknown, Discriminated>,
> extends TypedEmitter<ClientEvents<StandardSchemaV1.InferOutput<ServerSchema>>> {
  private ws: WebSocket | null = null;
  private url: string;
  private serverSchema: ServerSchema;
  private clientSchema: ClientSchema;

  constructor({ url, serverSchema, clientSchema }: ClientProps<ServerSchema, ClientSchema>) {
    super();
    this.url = url;
    this.serverSchema = serverSchema;
    this.clientSchema = clientSchema;
  }

  public connect(): void {
    this.ws = new WebSocket(this.url);

    this.ws.onopen = () => {
      this.emit('open', undefined);
    };
    this.ws.onerror = (ev) => {
      this.emit('connectionError', ev);
    };
    this.ws.onclose = (ev) => {
      this.emit('close', { code: ev.code, reason: ev.reason });
    };

    type EventMap = ClientEvents<StandardSchemaV1.InferOutput<ServerSchema>>;

    this.ws.addEventListener('message', (event: MessageEvent) => {
      let raw: unknown;
      try {
        raw = JSON.parse(event.data as string);
      } catch {
        this.emit('invalidMessage', {
          raw: event.data,
          summary: 'malformed JSON',
        });
        return;
      }
      const result = parse(this.serverSchema, raw);
      if (result.issues) {
        this.emit('invalidMessage', {
          raw,
          summary: summarizeIssues(result.issues),
        });
        return;
      }

      const message = result.value;
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
      this.emit('message', message as EventMap['message']);
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
      this.emit(message.type as keyof EventMap, message as EventMap[keyof EventMap]);
    });

    this.ws.addEventListener('error', (event: Event) => {
      this.emit('connectionError', event);
    });
  }

  public send(message: ClientSchema): void {
    if (!this.ws) return;
    const result = parse(this.clientSchema, message);
    if (result.issues) {
      throw new Error(`Refusing to send invalid message: ${summarizeIssues(result.issues)}`);
    }
    if (this.ws.readyState !== WebSocket.OPEN) {
      throw new Error('WebSocket is not open');
    }
    this.ws.send(JSON.stringify(message));
  }

  public disconnect(): void {
    this.ws?.close();
  }
}

function parse<Schema extends StandardSchemaV1<unknown, Discriminated>>(
  schema: Schema,
  input: StandardSchemaV1.InferInput<Schema>
): StandardSchemaV1.Result<StandardSchemaV1.InferOutput<Schema>> {
  const result = schema['~standard'].validate(input);
  if (result instanceof Promise) throw new Error('Only synchronous results allowed');
  return result;
}

function summarizeIssues(issues: readonly StandardSchemaV1.Issue[]): string {
  return issues
    .map((issue) => {
      const path = formatPath(issue.path);
      return path ? `${path}: ${issue.message}` : issue.message;
    })
    .join('\n');
}

function formatPath(
  path: readonly (PropertyKey | StandardSchemaV1.PathSegment)[] | undefined
): string {
  if (!path || path.length === 0) return '';

  return path
    .map((segment) => {
      // PathSegment is { key: PropertyKey }, plain segments are PropertyKey directly
      const key = typeof segment === 'object' ? segment.key : segment;
      return typeof key === 'number' ? `[${key.toString()}]` : `.${String(key)}`;
    })
    .join('')
    .replace(/^\./, ''); // strip leading dot for the first segment
}
