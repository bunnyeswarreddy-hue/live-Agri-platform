'use client'

import Link from 'next/link'
import { Tractor, ShoppingCart, ShieldCheck } from 'lucide-react'
import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          Welcome to <span>Agri Live</span>
        </h1>
        <p className={styles.subtitle}>
          The next-generation GIS Intelligence & Marketplace Platform. Connect demand with supply dynamically.
        </p>

        <div className={styles.buttonGroup}>
          <Link href="/farmer" className={`${styles.loginBtn} ${styles.primary}`}>
            <Tractor size={24} />
            Farmer Portal
          </Link>
          
          <Link href="/buyer" className={styles.loginBtn}>
            <ShoppingCart size={24} />
            Buyer Portal
          </Link>
          
          <Link href="/admin" className={styles.loginBtn}>
            <ShieldCheck size={24} />
            Admin Dashboard
          </Link>
        </div>
      </div>
    </main>
  )
}
