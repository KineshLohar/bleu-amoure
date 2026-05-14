import {redirect} from 'react-router';
import type {Route} from './+types/account_.authorize';

export async function loader({context}: Route.LoaderArgs) {
  const token = context.session.get('customerAccessToken');

  if (token) {
    throw redirect('/account');
  }

  throw redirect('/account/login');
}


// import type {Route} from './+types/account_.authorize';

// export async function loader({context}: Route.LoaderArgs) {
//   return context.customerAccount.authorize();
// }
