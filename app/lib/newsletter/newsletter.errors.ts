export class NewsletterError
  extends Error {
  constructor(
    message: string,
  ) {
    super(message);

    this.name =
      'NewsletterError';
  }
}

export class NewsletterValidationError
  extends NewsletterError {
  constructor(
    message: string,
  ) {
    super(message);

    this.name =
      'NewsletterValidationError';
  }
}

export class NewsletterDatabaseError
  extends NewsletterError {
  constructor() {
    super(
      'Unable to process newsletter subscription.',
    );

    this.name =
      'NewsletterDatabaseError';
  }
}