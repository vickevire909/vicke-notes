export type ServerSchemaMap = Record<string, (...args: never[]) => void>;
export type ClientSchemaMap = Record<string, (...args: never[]) => Promise<unknown>>;
