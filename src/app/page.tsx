import { ShowcaseInteractive } from '@/components/ShowcaseInteractive';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Avatar, Button, Card, Link } from '@/components/ui';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>abcqwq starter</h1>
            <p className={styles.subtitle}>
              CSS Modules, design tokens, and Base UI primitives.
            </p>
          </div>
          <ThemeToggle />
        </header>

        <section className={styles.section}>
          <h2 className={styles.sectionLabel}>Identity &amp; Links</h2>
          <Card surface="2" shadow="md" padding="lg">
            <div className={styles.profile}>
              <Avatar
                src="https://avatars.githubusercontent.com/u/57083494?v=4"
                alt="abcqwq"
                size="md"
              />
              <div>
                <p className={styles.profileName}>abcqwq</p>
                <p className={styles.profileRole}>swe @ gojek</p>
              </div>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: '1rem' }}>
                <Link href="https://github.com/abcqwq" external>
                  github
                </Link>
              </div>
            </div>
          </Card>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionLabel}>Elevation &amp; Surfaces</h2>
          <div className={styles.shadowGrid}>
            <Card surface="3" shadow="sm" padding="md">
              <span className={styles.shadowLabel}>Small shadow</span>
            </Card>
            <Card surface="3" shadow="md" padding="md">
              <span className={styles.shadowLabel}>Medium shadow</span>
            </Card>
            <Card surface="3" shadow="lg" padding="md">
              <span className={styles.shadowLabel}>Large shadow</span>
            </Card>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionLabel}>Buttons</h2>
          <div className={styles.row}>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="secondary" disabled>
              Disabled
            </Button>
          </div>
        </section>

        <ShowcaseInteractive />
      </div>
    </main>
  );
}
