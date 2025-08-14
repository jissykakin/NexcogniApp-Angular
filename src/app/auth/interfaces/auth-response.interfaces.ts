export interface AuthResponse {
  JWTToken: string;
  user:     User;
}

export interface User {
  idProfessional: string;
  name:           string;
  email:          string;
  profession:     string;
}
