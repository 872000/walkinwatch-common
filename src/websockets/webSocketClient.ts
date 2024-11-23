import { EventEmitter } from 'events';
import WebSocket from 'ws';

import { Logger } from '../utils';

abstract class WebSocketClient extends EventEmitter {
  protected logger: Logger;
  protected ws: WebSocket;
  private shouldReconnect: boolean;
  private isReconnecting: boolean;
  private reconnectAttemptCount: number;
  private reconnectTimer: NodeJS.Timeout | null;
  private pingTimer: NodeJS.Timeout | null;
  private connectionAlive: boolean;

  constructor(host: string, port: number, path: string, shouldReconnect = true) {
    super();
    const wsUrl = `ws://${host}:${port}${path.startsWith('/') ? path : `/${path}`}`;

    this.logger = new Logger('output/webSocketClient.log', ['WebSocketClient']);
    this.ws = new WebSocket(wsUrl);
    this.shouldReconnect = shouldReconnect;
    this.reconnectAttemptCount = 0;
    this.isReconnecting = false;
    this.reconnectTimer = null;
    this.pingTimer = null;
    this.connectionAlive = false;

    this.setupWebSocketListeners();
  }

  private setupWebSocketListeners(): void {
    this.ws.on('open', () => {
      this.logger.log('WebSocket client connected to the server');
      this.reconnectAttemptCount = 0;

      if (this.reconnectTimer) {
        clearTimeout(this.reconnectTimer);
        this.reconnectTimer = null;
      }

      this.connectionAlive = true;
      this.pingTimer = setInterval(() => {
        if (!this.connectionAlive) {
          this.ws.terminate();
          return;
        }

        this.connectionAlive = false;
        this.ws.ping();
      }, 30000);

      this.emit('connected');
    });

    this.ws.on('message', (data: string | Buffer) => {
      this.handleMessage(data);
    });

    this.ws.on('pong', () => {
      this.connectionAlive = true;
    });

    this.ws.on('close', (code: number, reason: Buffer) => {
      this.logger.log(`WebSocket client disconnected: Code ${code}, Reason: ${reason.toString()}`);
      this.isReconnecting = false;

      if (this.shouldReconnect) {
        this.scheduleReconnection();
      }

      if (this.pingTimer) {
        clearInterval(this.pingTimer);
        this.pingTimer = null;
      }

      this.emit('disconnected', { code, reason: reason.toString() });
    });

    this.ws.on('error', (error: Error) => {
      this.logger.error(`WebSocket error: ${error.message}`);
      if (this.shouldReconnect && !this.isReconnecting) {
        this.scheduleReconnection();
      }
      this.emit('error', error);
    });
  }

  private scheduleReconnection(): void {
    if (this.isReconnecting) {
      this.logger.log('Already attempting to reconnect');
      return;
    }

    this.isReconnecting = true;
    const retryDelay = Math.min(1000 * Math.pow(2, this.reconnectAttemptCount), 30000);
    this.reconnectAttemptCount += 1;
    this.logger.log(`Reconnecting in ${retryDelay / 1000}s...`);

    this.reconnectTimer = setTimeout(() => {
      this.ws = new WebSocket(this.ws.url);
      this.setupWebSocketListeners();
    }, retryDelay);
  }

  public disconnect(): void {
    this.logger.log('Closing WebSocket connection');

    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }

    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    this.ws.close();
    this.connectionAlive = false;
    this.isReconnecting = false;
  }

  protected async sendMessage(event: string, data: any): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.ws.readyState === WebSocket.OPEN) {
        const message = JSON.stringify({ event, data });
        this.ws.send(message, (err) => {
          if (err) {
            this.logger.error(`Failed to send message: ${err.message}`);
            reject(err);
          } else {
            this.logger.log(`Sent message: ${message}`);
            resolve();
          }
        });
      } else {
        const errorMsg = 'WebSocket is not open.';
        this.logger.error(errorMsg);
        reject(new Error(errorMsg));
      }
    });
  }

  protected abstract handleMessage(message: string | Buffer): void;

  on(event: 'connected' | 'disconnected' | 'message' | 'error', 
     listener: ((data?: any) => void)): this {
    return super.on(event, listener);
  }
}

export default WebSocketClient;
