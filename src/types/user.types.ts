export type UserDTO = {
  id: string;
  name: string;
  email: string;
  isAdmin?: boolean;
  roles?: string[];
  token?: string;
  passwordHash?: string;
  lastLogin?: Date;
  expiresAt?: Date;
};

export type UserRegistrationDTO = {
  name: string;
  email: string;
  password: string;
};
