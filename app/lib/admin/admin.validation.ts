import {
    z,
  } from 'zod';
  
  export const adminLoginSchema =
    z.object({
      email:
        z
          .string()
          .trim()
          .email(),
  
      password:
        z
          .string()
          .min(8),
    });
  
  export const createAdminSchema =
    z.object({
      email:
        z
          .string()
          .trim()
          .email(),
  
      password:
        z
          .string()
          .min(12),
  
      role:
        z.enum([
          'SUPER_ADMIN',
          'ADMIN',
          'EDITOR',
          'MARKETER',
        ]),
    });