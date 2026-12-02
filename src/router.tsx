import type { AnchorHTMLAttributes } from 'react'

/**
 * Standalone build: internal links render as hash links (`#/hospitals`, `#/doctors` ...).
 * Those inner pages are not part of this package, so they are placeholders until you point them at real URLs.
 */
export function Link({ to, ...p }: { to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  return <a href={`#${to}`} {...p} />
}
