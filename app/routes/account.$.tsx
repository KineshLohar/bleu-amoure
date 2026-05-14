import {redirect} from 'react-router';
import type {Route} from './+types/account.$';

export async function loader({context}: Route.LoaderArgs) {
  const token = context.session.get('customerAccessToken');

  if (token) {
    return redirect('/account/profile');
  }

  return redirect('/account/login');
}

// import {redirect} from 'react-router';
// import type {Route} from './+types/account.$';

// // fallback wild card for all unauthenticated routes in account section
// export async function loader({context}: Route.LoaderArgs) {
//   await context.customerAccount.handleAuthStatus();

//   return redirect('/account');
// }
