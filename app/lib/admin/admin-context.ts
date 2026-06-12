export interface AdminOutletContext {
    admin: {
      id: string;
      email: string;
      role:
        | 'SUPER_ADMIN'
        | 'ADMIN'
        | 'EDITOR'
        | 'MARKETER';
    };
  }