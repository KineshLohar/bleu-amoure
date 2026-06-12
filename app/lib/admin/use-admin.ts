import {
    useOutletContext,
  } from 'react-router';
  
  import type {
    AdminOutletContext,
  } from './admin-context';
  
  export function useAdmin() {
    return useOutletContext<AdminOutletContext>()
      .admin;
  }