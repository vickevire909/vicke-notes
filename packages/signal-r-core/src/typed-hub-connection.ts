import { type HubConnection } from '@microsoft/signalr';
import type { ClientSchemaMap, ServerSchemaMap } from './types.js';

export class TypedHubConnection<TServer extends ServerSchemaMap, TClient extends ClientSchemaMap> {
  constructor(private connection: HubConnection) {}

  /** Starts the connection.
   *
   * @returns {Promise<void>} A Promise that resolves when the connection has been successfully established, or rejects with an error.
   */
  async start(): Promise<void> {
    await this.connection.start();
  }

  /** Stops the connection.
   *
   * @returns {Promise<void>} A Promise that resolves when the connection has been successfully terminated, or rejects with an error.
   */
  async stop(): Promise<void> {
    await this.connection.stop();
  }

  /**
   * @returns {HubConnection} The underlying hub connection.
   */
  get raw(): HubConnection {
    return this.connection;
  }

  /** Registers a handler that will be invoked when the hub method with the specified method name is invoked.
   *
   * @param {M} methodName The name of the hub method to define.
   * @param {TServer[M]} handler The handler that will be raised when the hub method is invoked.
   */
  on<M extends keyof TServer & string>(methodName: M, handler: TServer[M]): void {
    this.connection.on(methodName, handler);
  }

  /** Removes all handlers for the specified hub method.
   *
   * @param {string} methodName The name of the method to remove handlers for.
   */
  off(methodName: keyof TServer & string): void;

  /** Removes the specified handler for the specified hub method.
   *
   * You must pass the exact same Function instance as was previously passed to {@link @microsoft/signalr.HubConnection.on}. Passing a different instance (even if the function
   * body is the same) will not remove the handler.
   *
   * @param {M} methodName The name of the method to remove handlers for.
   * @param {TServer[M]} handler The handler to remove. This must be the same Function instance as the one passed to {@link @microsoft/signalr.HubConnection.on}.
   */
  off<M extends keyof TServer & string>(methodName: M, handler: TServer[M]): void;

  off<M extends keyof TServer & string>(methodName: M, handler?: TServer[M]): void {
    if (handler) {
      this.connection.off(methodName, handler as unknown as (...args: unknown[]) => void);
    } else {
      this.connection.off(methodName);
    }
  }

  /** Invokes a hub method on the server using the specified name and arguments.
   *
   * The Promise returned by this method resolves when the server indicates it has finished invoking the method. When the promise
   * resolves, the server has finished invoking the method. If the server method returns a result, it is produced as the result of
   * resolving the Promise.
   *
   * @param {M} methodName The name of the server method to invoke.
   * @param {Parameters<TClient[M]>} args The arguments used to invoke the server method.
   * @returns {ReturnType<TClient[M]>} A Promise that resolves with the result of the server method (if any), or rejects with an error.
   */
  invoke<M extends keyof TClient & string>(
    methodName: M,
    ...args: Parameters<TClient[M]>
  ): ReturnType<TClient[M]> {
    return this.connection.invoke(methodName, ...args) as ReturnType<TClient[M]>;
  }

  /** Invokes a hub method on the server using the specified name and arguments. Does not wait for a response from the receiver.
   *
   * The Promise returned by this method resolves when the client has sent the invocation to the server. The server may still
   * be processing the invocation.
   *
   * @param {M} methodName The name of the server method to invoke.
   * @param {Parameters<TClient[M]>} args The arguments used to invoke the server method.
   * @returns {Promise<void>} A Promise that resolves when the invocation has been successfully sent, or rejects with an error.
   */
  send<M extends keyof TClient & string>(
    methodName: M,
    ...args: Parameters<TClient[M]>
  ): Promise<void> {
    return this.connection.send(methodName, ...args);
  }
}
