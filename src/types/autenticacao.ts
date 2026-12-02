export interface LoginRequest {
  email: string;
  senha: string;
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
  nome: string;
  cargo: string | null;
}

export interface RefreshResponse {
  token: string;
  refreshToken: string;
}

export type Sessao = LoginResponse;
