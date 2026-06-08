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

    /* -------------------------------------------------------------------------- */
/* Admin Users                                                                */
/* -------------------------------------------------------------------------- */

export const adminRoleEnum =
pgEnum(
  'admin_role',
  [
    'SUPER_ADMIN',
    'ADMIN',
    'EDITOR',
    'MARKETER',
  ],
);

export const adminUsers =
pgTable(
  'admin_users',
  {
    id: text()
      .primaryKey(),

    email:
      text()
        .notNull()
        .unique(),

    passwordHash:
      text(
        'password_hash',
      ).notNull(),

    role:
      adminRoleEnum()
        .default(
          'SUPER_ADMIN',
        )
        .notNull(),

    lastLoginAt:
      timestamp({
        withTimezone:
          true,
      }),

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

/* -------------------------------------------------------------------------- */
/* Audit Logs                                                                 */
/* -------------------------------------------------------------------------- */

export const auditLogs =
pgTable(
  'audit_logs',
  {
    id: text()
      .primaryKey(),

    adminUserId:
      text(
        'admin_user_id',
      ),

    action:
      text()
        .notNull(),

    entity:
      text(),

    entityId:
      text(),

    metadata:
      jsonb(),

    createdAt:
      timestamp({
        withTimezone:
          true,
      })
        .defaultNow()
        .notNull(),
  },
);