/**
 * AUTH ERRORS — Bleu Amoure
 *
 * Authentication domain error hierarchy.
 * Typed domain failures for predictable auth behavior.
 */

export interface ErrorMetadata {
    code?: string;
    details?: Record<string, unknown>;
    cause?: unknown;
}

export class AppError extends Error {
    public readonly statusCode: number;
    public readonly isOperational: boolean;
    public readonly metadata?: ErrorMetadata;

    constructor(
        message: string,
        statusCode = 500,
        metadata?: ErrorMetadata,
    ) {
        super(message);

        this.name = this.constructor.name;
        this.statusCode = statusCode;
        this.isOperational = true;
        this.metadata = metadata;

        Error.captureStackTrace?.(this, this.constructor);
    }
}

/**
 * Generic auth domain failure
 */
export class AuthenticationError extends AppError {
    constructor(
        message = 'Authentication failed',
        metadata?: ErrorMetadata,
    ) {
        super(message, 401, metadata);
    }
}

/**
 * Invalid login credentials
 */
export class InvalidCredentialsError extends AuthenticationError {
    constructor(metadata?: ErrorMetadata) {
        super('Invalid email or password', metadata);
    }
}

/**
 * No authenticated customer session
 */
export class UnauthorizedError extends AuthenticationError {
    constructor(metadata?: ErrorMetadata) {
        super('Unauthorized access', metadata);
    }
}

/**
 * Session exists but token expired
 */
export class SessionExpiredError extends AuthenticationError {
    constructor(metadata?: ErrorMetadata) {
        super('Session expired. Please log in again.', metadata);
    }
}

/**
 * Registration failure
 */
export class RegistrationError extends AuthenticationError {
    constructor(
        message = 'Customer registration failed',
        metadata?: ErrorMetadata,
    ) {
        super(message, metadata);
    }
}

/**
 * Password recovery failure
 */
export class PasswordRecoveryError extends AuthenticationError {
    constructor(
        message = 'Password recovery failed',
        metadata?: ErrorMetadata,
    ) {
        super(message, metadata);
    }
}

/**
 * Auth validation failure
 */
export class AuthValidationError extends AuthenticationError {
    constructor(
        message = 'Authentication validation failed',
        metadata?: ErrorMetadata,
    ) {
        super(message, metadata);
    }
}