export class AdminAuthError
  extends Error {
  constructor(
    message =
      'Authentication failed',
  ) {
    super(
      message,
    );

    this.name =
      'AdminAuthError';
  }
}

export class AdminUnauthorizedError
  extends Error {
  constructor(
    message =
      'Unauthorized',
  ) {
    super(
      message,
    );

    this.name =
      'AdminUnauthorizedError';
  }
}

export class AdminForbiddenError
  extends Error {
  constructor(
    message =
      'Forbidden',
  ) {
    super(
      message,
    );

    this.name =
      'AdminForbiddenError';
  }
}