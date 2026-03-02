import './globals.css'
import styles from './layout.module.css'

export const metadata = {
  title: 'EventSpark — Conference',
  description: 'High-converting event landing and checkout UI',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={styles.body}>
        <header className={styles.header}>
          <div className={styles.brand}>EventSpark</div>
          <nav className={styles.nav}>
            <a href="/">Home</a>
            <a href="/speakers">Speakers</a>
            <a href="/schedule">Schedule</a>
            <a href="/venue">Venue</a>
            <a href="/tickets">Tickets</a>
            <a href="/style-guide">Style Guide</a>
          </nav>
        </header>

        <main className={styles.main}>{children}</main>

        <footer className={styles.footer}>
          <div>© EventSpark — Built with ❤️</div>
        </footer>
      </body>
    </html>
  )
}
