import type { PropsWithChildren } from 'react'
import styles from './HomePage.module.scss'

export const HomePage: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <main className={styles.homePage}>
      {children}
    </main>
  )
}