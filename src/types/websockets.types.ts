import { WEBSOCKET_EVENT } from '../constants/websockets';

export type WebsocketMessage<T = any> = {
  event: typeof WEBSOCKET_EVENT[keyof typeof WEBSOCKET_EVENT];
  data: T;
  token?: string;
};