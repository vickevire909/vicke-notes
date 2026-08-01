import { type } from 'arktype';

const NoteAdded = type({
  type: "'noteAdded'",
  data: {
    noteId: 'string',
    timestamp: 'string.date.iso.parse',
    description: 'string',
  },
});

const PageAdded = type({
  type: "'pageAdded'",
  data: {
    pageId: 'string',
    timestamp: 'string.date.iso.parse',
  },
});

export const ServerMessageSchema = NoteAdded.or(PageAdded);

export const ClientMessageSchema = type({ type: "'ping'", data: {} }).or({
  type: "'foo'",
  data: {
    bar: 'string',
  },
});

export type ServerMessage = typeof ServerMessageSchema.infer;
export type ClientMessage = typeof ClientMessageSchema.infer;
