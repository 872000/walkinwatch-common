import WebSocket, { Server as WebSocketServerInstance } from 'ws';

import { Logger } from '../utils';

abstract class WebSocketServer {
  protected logger: Logger;
  private wss: WebSocketServerInstance;
  private heartbeatInterval: NodeJS.Timeout | null;

  constructor(port: number, path: string) {
    this.logger = new Logger('output/webSocketServer.log', ['WebSocketServer']);
    this.wss = new WebSocketServerInstance({ port, path });

    this.wss.on('connection', this.onConnection.bind(this));
    this.heartbeatInterval = setInterval(this.heartbeat.bind(this), 30000);

    this.logger.log(`WebSocket server started on port ${port}`);
  }

  protected onConnection(ws: WebSocket & { isAlive?: boolean }): void {
    ws.isAlive = true;

    ws.on('pong', () => {
      ws.isAlive = true;
    });

    ws.on('message', async (message: string) => {
      await this.onMessage(ws, message);
    });

    ws.on('close', (code: number, reason: Buffer) => this.onClose(ws, code, reason));
    ws.on('error', (error: Error) => this.onError(ws, error));

    this.logger.log('New client connected');
  }

  protected abstract onMessage(ws: WebSocket, message: string): Promise<void>;

  protected onClose(ws: WebSocket, code: number, reason: Buffer): void {
    this.logger.log(`Client disconnected: Code: ${code}, Reason: ${reason.toString()}`);
  }

  private onError(ws: WebSocket, error: Error): void {
    this.logger.error(`WebSocket error: ${error.message}`);
  }

  private heartbeat(): void {
    this.wss.clients.forEach((ws: WebSocket & { isAlive?: boolean }) => {
      if (ws.isAlive === false) {
        this.logger.log('Terminating unresponsive client');
        return ws.terminate();
      }

      ws.isAlive = false;
      ws.ping();
    });
  }

  public close(): void {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
    this.wss.close();
    this.logger.log('WebSocket server closed');
  }

  protected broadcast(message: string): void {
    this.wss.clients.forEach((client: WebSocket & { isAlive?: boolean }) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  }

  protected sendToClient(client: WebSocket, message: string): void {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  }
}

export default WebSocketServer;
