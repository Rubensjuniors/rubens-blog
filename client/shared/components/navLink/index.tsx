'use client'

import Link, { LinkProps } from 'next/link'
import { usePathname } from 'next/navigation'

interface NavLinkProps extends LinkProps {
  className?: string
  activeClassName?: string
  inactiveClassName?: string
  children: React.ReactNode
}

export function NavLink({
  href,
  className = '',
  activeClassName = '',
  inactiveClassName = '',
  children,
  ...props
}: NavLinkProps) {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <Link
      href={href}
      className={`${className} ${isActive ? activeClassName : inactiveClassName}`.trim()}
      {...props}
    >
      {children}
    </Link>
  )
}
