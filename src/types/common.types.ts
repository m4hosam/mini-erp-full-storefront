// User Roles
export type UserRole = 'OWNER' | 'ADMIN' | 'MANAGER' | 'DELIVERY_DRIVER' | 'ACCOUNTANT';

// User Type
export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: UserRole;
}

// Language
export type Language = 'en' | 'ar';

// Theme
export type Theme = 'light' | 'dark' | 'system';

// Status
export type Status = 'active' | 'inactive';

// Generic ID type
export type ID = number | string;

// Base lookup type for all entity lookups (supports bilingual names)
export interface BaseLookupDto {
  id: number;
  nameEn: string;
  nameAr: string;
}
