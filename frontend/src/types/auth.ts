export type UserPayload = {
  id: number;
  name: string;
  email: string;
  roles?: string[];
  created_at?: string;
};

export type AuthResponse = {
  message: string;
  token: string;
  user: UserPayload;
};

export type CurrentUserResponse = {
  message: string;
  data: UserPayload;
};
