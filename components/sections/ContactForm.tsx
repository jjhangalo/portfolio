"use client";

import { CaretDown, CheckCircle, PaperPlaneTilt } from "@phosphor-icons/react";
import { FormEvent, useMemo, useState } from "react";
import styles from "./contact-form.module.css";

const projectTypes = [
  "Business platform architecture",
  "Workflow automation",
  "System integration",
  "Technical consulting",
  "Other / custom request",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: projectTypes[0],
    context: "",
  });
  const [prepared, setPrepared] = useState(false);

  const mailto = useMemo(() => {
    const subject = `Project inquiry — ${form.type}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Project type: ${form.type}`,
      "",
      "Project context:",
      form.context,
    ].join("\n");

    return `mailto:contact@hangalo.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [form]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPrepared(true);
  };

  if (prepared) {
    return (
      <div className={styles.prepared} role="status">
        <CheckCircle aria-hidden="true" size={34} weight="duotone" />
        <p className={styles.formEyebrow}>Brief prepared</p>
        <h3>Your project context is ready.</h3>
        <p>
          Open your email app to review and send it to <strong>contact@hangalo.com</strong>. Nothing has been sent automatically.
        </p>
        <div className={styles.preparedActions}>
          <a className={styles.submitButton} href={mailto}>
            Open email draft <PaperPlaneTilt aria-hidden="true" size={18} weight="bold" />
          </a>
          <button className={styles.editButton} onClick={() => setPrepared(false)} type="button">
            Edit the brief
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formHeader}>
        <p className={styles.formEyebrow}>Project brief</p>
        <p>All fields are required. Your answers stay in the browser until you choose to open the email draft.</p>
      </div>

      <div className={styles.fieldGrid}>
        <div className={styles.field}>
          <label htmlFor="contact-name">Name</label>
          <input
            autoComplete="name"
            id="contact-name"
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            placeholder="Your name"
            required
            type="text"
            value={form.name}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-email">Email</label>
          <input
            autoComplete="email"
            id="contact-email"
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            placeholder="you@email.com"
            required
            type="email"
            value={form.email}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-type">Project type</label>
        <div className={styles.selectWrap}>
          <select
            id="contact-type"
            onChange={(event) => setForm((current) => ({ ...current, type: event.target.value }))}
            required
            value={form.type}
          >
            {projectTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
          <CaretDown aria-hidden="true" size={18} />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-context">Project context</label>
        <textarea
          id="contact-context"
          onChange={(event) => setForm((current) => ({ ...current, context: event.target.value }))}
          placeholder="What is the operational problem, who is affected, and what needs to improve?"
          required
          rows={8}
          value={form.context}
        />
      </div>

      <button className={styles.submitButton} type="submit">
        Prepare email brief <PaperPlaneTilt aria-hidden="true" size={18} weight="bold" />
      </button>
    </form>
  );
}
