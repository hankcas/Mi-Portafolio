import { useEffect, useState } from 'react'
import { personalInfo } from '../data/portfolio'
import styles from './Footer.module.css'

export default function Footer() {
  // Starts with the year of the build (the one in the pre-rendered HTML).
  const [year, setYear] = useState(__BUILD_YEAR__)
  useEffect(() => setYear(new Date().getFullYear()), [])

  return (
    <footer className={styles.footer}>
      <p>
        © {year} {personalInfo.name} · Hecho con React, TypeScript y Vite
      </p>
      <p className={styles.status}>
        <span className={styles.dot} aria-hidden="true" />
        {personalInfo.location}
      </p>
    </footer>
  )
}
