export type AdminRole =
  | 'SUPER_ADMIN'
  | 'ADMIN'
  | 'EDITOR'
  | 'MARKETER';

export interface AdminUser {
  id: string;

  email: string;

  role: AdminRole;

  lastLoginAt?: Date | null;

  createdAt: Date;

  updatedAt: Date;
}

export interface AdminLoginInput {
  email: string;

  password: string;
}

export interface CreateAdminInput {
  email: string;

  password: string;

  role: AdminRole;
}

export interface AdminSessionUser {
  id: string;

  email: string;

  role: AdminRole;
}