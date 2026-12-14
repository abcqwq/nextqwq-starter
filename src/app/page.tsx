import { ShowcaseInteractive } from '@/components/ShowcaseInteractive';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Avatar, Badge, Button, Card, Link } from '@/components/ui';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>abcqwq starter</h1>
            <p className={styles.subtitle}>
              Soft, RSC-native UI primitives built on Base UI &amp; CSS Modules.
            </p>
          </div>
          <ThemeToggle />
        </header>

        <section className={styles.section}>
          <h2 className={styles.sectionLabel}>Identity</h2>
          <Card surface="2" shadow="md" padding="lg">
            <div className={styles.profile}>
              <Avatar
                src="https://avatars.githubusercontent.com/u/57083494?v=4"
                alt="abcqwq"
                size="md"
              />
              <div className={styles.profileMeta}>
                <div className={styles.profileTitleRow}>
                  <p className={styles.profileName}>abcqwq</p>
                  <Badge tone="accent">starter</Badge>
                </div>
                <p className={styles.profileRole}>swe @ gojek</p>
              </div>
              <div className={styles.profileActions}>
                <Link href="https://github.com/abcqwq" external>
                  github
                </Link>
              </div>
            </div>
          </Card>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionLabel}>Actions</h2>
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
