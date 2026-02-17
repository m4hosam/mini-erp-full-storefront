
export interface Customer {
  id: number;
  name: string;
  phone: string;
  address?: string;
  addressDetails?: string;
  area?: string;
}

export interface LoginCredentials {
  phone: string;
  password: string;
}

export interface SignupCredentials {
  name: string;
  phone: string;
  password: string;
  address: string;
  addressDetails?: string;
  area?: string;
}

export interface AuthResult {
  accessToken: string;
  customer: Customer;
}

export interface AuthState {
  user: Customer | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: Customer | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}
