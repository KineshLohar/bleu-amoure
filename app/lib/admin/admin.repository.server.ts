import {
    eq,
  } from 'drizzle-orm';
  
  import {
    getDb,
  } from '~/lib/db';
  
  import {
    adminUsers,
  } from '~/lib/db';
  
  import type {
    RouteContext,
  } from '~/lib/types/route-context';
  
  export async function findAdminByEmail(
    context: RouteContext,
    email: string,
  ) {
    const db =
      getDb(
        context,
      );
  
    const result =
      await db
        .select()
        .from(
          adminUsers,
        )
        .where(
          eq(
            adminUsers.email,
            email.toLocaleLowerCase(),
          ),
        )
        .limit(1);
  
    return (
      result[0] ??
      null
    );
  }
  
  export async function findAdminById(
    context: RouteContext,
    id: string,
  ) {
    const db =
      getDb(
        context,
      );
  
    const result =
      await db
        .select()
        .from(
          adminUsers,
        )
        .where(
          eq(
            adminUsers.id,
            id,
          ),
        )
        .limit(1);
  
    return (
      result[0] ??
      null
    );
  }

  export async function updateAdminLastLogin(
    context: RouteContext,
    id: string,
  ) {
    const db =
      getDb(
        context,
      );
  
    await db
      .update(
        adminUsers,
      )
      .set({
        lastLoginAt:
          new Date(),
      })
      .where(
        eq(
          adminUsers.id,
          id,
        ),
      );
  }