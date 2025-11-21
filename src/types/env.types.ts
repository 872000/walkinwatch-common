import { SERVICE_NAME } from '../constants/services';



// Shared environment modes
export type EnvMode = 'development' | 'production' | 'test';

export type LLMProviderName = 'gemini' | 'openai' | 'local';
export type StorageProviderName = 'local' | 'gcs';

// Common configuration shared between REST and WebSocket
export type BaseConfig = {
  env: EnvMode;
};

// Combined environment configuration
export type EnvConfig = BaseConfig & {
  storage: {
    provider: StorageProviderName;
    bucket?: string;
    publicBaseUrl?: string;
    uploadPrefix: string;
    signedUrlTtlSeconds: number;
    cacheControl: string;
    uploadsRoot: string;
    credentials?: {
      keyFilename?: string;
      json?: string;
    };
  };
  mongo: {
    host: string;
    port: number;
    database: string;
    connectionString?: string;
    username?: string;
    password?: string;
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
  session: {
    accessTokenTtlMs: number;
    refreshTokenTtlMs: number;
    idleTimeoutMs: number;
  };
  allowedOrigins: string;
  llm: {
    provider: LLMProviderName;
    allowFallback: boolean;
    defaultProfile: string;
    gemini: {
      apiKey: string;
      model: string;
    };
    openai: {
      apiKey: string;
      baseUrl: string;
      model: string;
    };
    local: {
      baseUrl: string;
      model: string;
    };
  };
  appointments: {
    maxDaysInAdvance: number;
    quickSelectDays: number;
  };
  email: {
    enabled: boolean;
    host: string;
    port: number;
    secure: boolean;
    username: string;
    password: string;
    fromAddress: string;
    fromName: string;
  };
};
