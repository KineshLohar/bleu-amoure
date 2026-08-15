'use client';

import Link from 'next/link';
import {useParams} from 'next/navigation';

import type {ComponentProps} from 'react';

type LocalizedLinkProps = Omit<
  ComponentProps<typeof Link>,
  'href'
> & {
  href: string;
};

export function LocalizedLink({
  href,
  ...props
}: LocalizedLinkProps) {
  const params = useParams<{
    locale?: string;
  }>();

  const locale = params.locale;

  // External URL / hash / mailto / tel / etc.
  if (
    !href.startsWith('/') ||
    !locale
  ) {
    return (
      <Link
        href={href}
        {...props}
      />
    );
  }

  // Already localized.
  if (
    href === `/${locale}` ||
    href.startsWith(`/${locale}/`)
  ) {
    return (
      <Link
        href={href}
        {...props}
      />
    );
  }

  // Add current locale.
  const localizedHref =
    href === '/'
      ? `/${locale}`
      : `/${locale}${href}`;

  return (
    <Link
      href={localizedHref}
      {...props}
    />
  );
}