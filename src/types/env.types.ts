import { SERVICE_NAME } from '../constants/services';

// Common configuration shared between REST and WebSocket
type BaseConfig = {
  env: 'development' | 'production' | 'test';
};

// Combined environment configuration
export type EnvConfig = BaseConfig & {
  mongo: {
    host: string;
    port: number;
    database: string;
  };
  host: {
    [key in typeof SERVICE_NAME[keyof typeof SERVICE_NAME]]: string;
  };
  port: {
    [key in typeof SERVICE_NAME[keyof typeof SERVICE_NAME]]: number;
  };
  path: {
    [key in typeof SERVICE_NAME[keyof typeof SERVICE_NAME]]: string;
  };
  jwt: {
    secret: string;
    expiresIn: string;
  };
  allowedOrigins: string;
};
