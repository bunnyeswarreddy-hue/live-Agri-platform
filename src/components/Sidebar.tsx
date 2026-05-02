'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Tractor, ShoppingCart, ShieldCheck, Map } from 'lucide-react'
import styles from './Sidebar.module.css'

interface SidebarProps {
  role: 'farmer' | 'buyer' | 'admin'
}

export default function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname()

  const links = [
    { href: `/${role}`, label: 'Dashboard', icon: LayoutDashboard },
    { href: `/${role}/map`, label: 'Live Map', icon: Map },
  ]

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.logo}>AL</div>
        <h2>Agri Live</h2>
      </div>
      
      <div className={styles.roleBadge}>
        {role.toUpperCase()} PORTAL
      </div>

      <nav className={styles.nav}>
        {links.map((link) => {
          const Icon = link.icon
          const isActive = pathname === link.href
          return (
            <Link 
              key={link.href} 
              href={link.href}
              className={`${styles.navItem} ${isActive ? styles.active : ''}`}
            >
              <Icon size={20} />
              <span>{link.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className={styles.footer}>
        <Link href="/" className={styles.logoutBtn}>
          Exit Portal
        </Link>
      </div>
    </aside>
  )
}
