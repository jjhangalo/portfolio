import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ContactForm from "@/components/sections/ContactForm";
import styles from "@/app/interior.module.css";

export default function Contact() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <Header />
      <main className={styles.main} id="main-content">
        <section className={styles.routeHero} aria-labelledby="contact-title">
          <div>
            <p className={styles.routeEyebrow}>Contact / Selected partnerships</p>
            <h1 className={`${styles.routeTitle} ${styles.routeTitleWide}`} id="contact-title">
              Let&apos;s make complex work clear.
            </h1>
          </div>
          <p className={styles.routeLead}>
            If an important operation is held together by manual steps, scattered tools, or unclear data, tell me where the friction is.
          </p>
        </section>

        <section className={styles.contactLayout} aria-labelledby="inquiry-title">
          <div className={styles.contactInfo}>
            <p className={styles.sectionLabel}>Project inquiry</p>
            <h2 id="inquiry-title">Start with the problem.</h2>
            <p>
              Share enough context to understand the operation, the people involved, and the result you need. I will reply with the most useful next step.
            </p>
            <div className={styles.directLines}>
              <div className={styles.directLine}>
                <span>Direct email</span>
                <a href="mailto:contact@hangalo.com">contact@hangalo.com</a>
              </div>
              <div className={styles.directLine}>
                <span>Base of operations</span>
                <p>Luanda, Angola</p>
              </div>
            </div>
          </div>
          <div className={styles.contactFormShell}>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
