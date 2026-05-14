import {redirect} from 'react-router';
import type {Route} from './+types/account_.logout';

import {logoutCustomer} from '~/lib/auth/auth.service.server';

/**
 * /account/logout
 *
 * Custom auth logout.
 * Clears HTTP-only customer session.
 */

export async function loader() {
  return redirect('/');
}

export async function action({context}: Route.ActionArgs) {
  const headers = await logoutCustomer(context);

  return redirect('/account/login?logged_out=true', {
    headers,
  });
}


// import {redirect} from 'react-router';
// import type {Route} from './+types/account_.logout';

// // if we don't implement this, /account/logout will get caught by account.$.tsx to do login
// export async function loader() {
//   return redirect('/');
// }

// export async function action({context}: Route.ActionArgs) {
//   return context.customerAccount.logout();
// }
