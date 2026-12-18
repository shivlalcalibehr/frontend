
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: 'user' | 'viewer' | 'manager' | 'admin';
}

export interface AuthResponse {
  success: boolean;
  message: string;
  access_token: string;
  token_type: string;
  expires_in: number;
}

export interface UserResponse {
  success: boolean;
  user: AuthUser;
}

export interface ApiResponse {
  success: boolean;
  message: string;
}