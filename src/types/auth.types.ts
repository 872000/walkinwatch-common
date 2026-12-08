import type { AuthTokens, UserSessionDTO } from './session.types';

export interface LoginRequestDTO {
  email: string;
  password: string;
  device?: string;
  deviceName?: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  roles: string[];
  isAdmin?: boolean;
  profileImageUrl?: string | null;
}

export interface AuthResponse {
  /** @deprecated use accessToken instead */
  token: string;
  accessToken: string;
  tokens: AuthTokens;
  session: UserSessionDTO;
  user: AuthUser;
}

export interface RefreshSessionResponse {
  /** @deprecated use accessToken instead */
  token: string;
  accessToken: string;
  tokens: AuthTokens;
  session: UserSessionDTO;
  user: AuthUser;
}

export interface LogoutResponse {
  success: boolean;
}

export interface ActiveSessionsResponse {
  sessions: UserSessionDTO[];
}
