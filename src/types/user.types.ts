export type UserDTO = {
  id: string;
  name: string;
  email: string;
  token?: string;
  passwordHash?: string;
  lastLogin?: Date;
  expiresAt?: Date;
};
