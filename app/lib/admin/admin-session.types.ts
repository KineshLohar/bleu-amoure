export interface AdminSession {
    adminId: string;
  
    email: string;
  
    role:
      | 'SUPER_ADMIN'
      | 'ADMIN'
      | 'EDITOR'
      | 'MARKETER';
  }