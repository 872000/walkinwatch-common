import { SERVICE_NAME } from '@/constants/services';

// Base configuration type for service endpoints
type ServiceEndpointConfig = {
  [key in typeof SERVICE_NAME[keyof typeof SERVICE_NAME]]: string;
};

// Common configuration shared between REST and WebSocket
type BaseConfig = {
  env: 'development' | 'production' | 'test';
};

// WebSocket specific configuration
export type WebsocketEnvConfig = BaseConfig & {
  host: ServiceEndpointConfig;
  port: {
    [key in typeof SERVICE_NAME[keyof typeof SERVICE_NAME]]: number;
  };
  path: ServiceEndpointConfig;
};

// REST specific configuration
export type RestEnvConfig = BaseConfig & {
  port: number;
  allowedOrigin?: string;  // Changed to array for multiple origins
  apiVersion?: string;
  baseUrl?: string;
};

// Combined environment configuration
export type EnvConfig = {
  rest: RestEnvConfig;
  websocket: WebsocketEnvConfig;
};
