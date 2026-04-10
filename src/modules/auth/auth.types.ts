export interface SignupInput {
  name?: string;
  email: string;
  password: string;
}

export interface SigninInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  id: string;
  name: string | null;
  email: string;
}
