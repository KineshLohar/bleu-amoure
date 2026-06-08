import 'dotenv/config';

import { randomUUID } from 'crypto';

import {
  getDb,
} from '../app/lib/db/client.server';

import {
  adminUsers,
} from '../app/lib/db/schema';

import {
  hashPassword,
} from '../app/lib/admin/password.server';
import { eq } from 'drizzle-orm';

async function main() {
  try {
    const email =
      process.argv[2]?.trim();

    const password =
      process.argv[3];

    if (!email) {
      throw new Error(
        'Email is required',
      );
    }

    if (!password) {
      throw new Error(
        'Password is required',
      );
    }

    const db =
      getDb({
        env: {
          DATABASE_URL:
            process.env
              .DATABASE_URL!,
        },
      } as any);

    const existingAdmin =
      await db
        .select({
          id:
            adminUsers.id,
        })
        .from(adminUsers)
        .where(
          eq(
            adminUsers.email,
            email,
          ),
        )
        .limit(1);

    if (
      existingAdmin.length >
      0
    ) {
      throw new Error(
        `Admin already exists: ${email}`,
      );
    }

    const passwordHash =
      await hashPassword(
        password,
      );

    await db
      .insert(
        adminUsers,
      )
      .values({
        id:
          randomUUID(),

        email,

        passwordHash,

        role:
          'SUPER_ADMIN',
      });

    console.log(
      '✅ Admin created successfully',
    );

    process.exit(0);
  } catch (error) {
    console.error(
      '❌ CREATE_ADMIN_ERROR',
      error,
    );

    process.exit(1);
  }
}

void main();