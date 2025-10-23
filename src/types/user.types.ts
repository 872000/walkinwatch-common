export type UserDTO = {
  id: string;
  name: string;
  email: string;
  isAdmin?: boolean;
  roles?: string[];
  passwordHash?: string;
  lastLogin?: Date;
  profileImageUrl?: string | null;
};

export type UserRegistrationDTO = {
  name: string;
  email: string;
  password: string;
};
