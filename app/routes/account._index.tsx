import {redirect} from 'react-router';
import type {Route} from './+types/account.$';

export async function loader({context}: Route.LoaderArgs) {
  const token = context.session.get('customerAccessToken');

  if (token) {
    return redirect('/account/profile');
  }

  return redirect('/account/login');
}