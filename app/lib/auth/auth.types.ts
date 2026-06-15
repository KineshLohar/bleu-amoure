/**
 * AUTH TYPES — Bleu Amoure
 *
 * Central auth domain contracts.
 * No loose payloads.
 */

export interface CustomerSession {
    accessToken: string;
    expiresAt: string;
  }
  
  export interface LoginInput {
    email: string;
    password: string;
  }
  
  export interface RegisterInput {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
    acceptsMarketing?: boolean;
  }
  
  export interface ForgotPasswordInput {
    email: string;
  }
  
  export interface AuthenticatedCustomer {
    id: string;
    email: string;
    firstName?: string | null;
    lastName?: string | null;
  }
  
  export interface LoginResult {
    customer: AuthenticatedCustomer | null;
    session: CustomerSession;
    cartHeaders?: Headers
  }
  
  export interface RegisterResult {
    customer: AuthenticatedCustomer;
  }
  
  export interface PasswordRecoveryResult {
    success: boolean;
    message: string;
  }
  
  export interface AuthValidationResult<T> {
    success: boolean;
    data?: T;
    errors?: Record<string, string>;
  }
  
  export interface AuthContextMetadata {
    requestId?: string;
    route?: string;
    ip?: string;
    userAgent?: string;
  }
  
  export interface AuthState {
    isAuthenticated: boolean;
    customer?: AuthenticatedCustomer;
  }
  
  export interface SessionCommitResult {
    headers: Headers;
  }
  
  export interface ShopifyCustomerUserError {
    code?: string;
    field?: string[];
    message: string;
  }
  
  export interface ShopifyCustomerAccessTokenResponse {
    accessToken: string;
    expiresAt: string;
  }