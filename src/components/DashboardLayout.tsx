import React from 'react'
import Sidebar from './Sidebar'
import styles from './DashboardLayout.module.css'

interface DashboardLayoutProps {
  children: React.ReactNode
  role: 'farmer' | 'buyer' | 'admin'
}

export default function DashboardLayout({ children, role }: DashboardLayoutProps) {
  return (
    <div className={styles.layout}>
      <Sidebar role={role} />
      <main className={styles.mainContent}>
        <div className={styles.topbar}>
          <h1>Welcome back, {role.charAt(0).toUpperCase() + role.slice(1)}!</h1>
          <div className={styles.profile}>
            <div className={styles.avatar}>U</div>
          </div>
        </div>
        <div className={styles.pageContent}>
          {children}
        </div>
      </main>
    </div>
  )
}
