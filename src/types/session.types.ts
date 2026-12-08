export type SessionMetadata = {
  device?: string | null;
  userAgent?: string | null;
  ipAddress?: string | null;
};

export type UserSessionDTO = SessionMetadata & {
  id: string;
  userId: string;
  createdAt: string;
  expiresAt: string;
  idleExpiresAt: string;
  lastAccessAt: string;
  revokedAt?: string | null;
};

export type AuthTokens = {
  accessToken: string;
  expiresIn: number;
  issuedAt: string;
};
