import {
    jsonb,
    pgEnum,
    pgTable,
    text,
    timestamp,
  } from 'drizzle-orm/pg-core';
  
  export const subscriberStatusEnum =
    pgEnum(
      'subscriber_status',
      [
        'ACTIVE',
        'UNSUBSCRIBED',
        'BOUNCED',
      ],
    );
  
  export const subscriberSourceEnum =
    pgEnum(
      'subscriber_source',
      [
        'FOOTER',
        'BLUE_CIRCLE',
        'BLOG',
        'POPUP',
        'ACCOUNT',
        'CHECKOUT',
        'MANUAL',
      ],
    );
  
  export const newsletterSubscribers =
    pgTable(
      'newsletter_subscribers',
      {
        id: text()
          .primaryKey(),
  
        email:
          text()
            .notNull()
            .unique(),
  
        status:
          subscriberStatusEnum()
            .default(
              'ACTIVE',
            )
            .notNull(),
  
        source:
          subscriberSourceEnum()
            .notNull(),
  
        preferences:
          jsonb()
            .notNull(),
  
        createdAt:
          timestamp({
            withTimezone:
              true,
          })
            .defaultNow()
            .notNull(),
  
        updatedAt:
          timestamp({
            withTimezone:
              true,
          })
            .defaultNow()
            .notNull(),
      },
    );