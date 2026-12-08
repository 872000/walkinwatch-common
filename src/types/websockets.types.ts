import { WEBSOCKET_EVENT } from '../constants/websockets';
import type { ClinicRealtimeListing } from './clinic.types';

export type WebsocketMessage<T = any> = {
  event: typeof WEBSOCKET_EVENT[keyof typeof WEBSOCKET_EVENT];
  data: T;
  token?: string;
};

/**
 * Server -> client clinics_update message carrying the realtime
 * clinic listing snapshot.
 */
export type ClinicsUpdateMessage = WebsocketMessage<{
  result?: {
    clinics?: ClinicRealtimeListing[];
  };
}>;