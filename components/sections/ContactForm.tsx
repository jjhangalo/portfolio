"use client";

import React, { useState } from "react";
import Button from "@/components/ui/Button";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", organization: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-border-low-contrast bg-surface p-8 max-w-xl mx-auto text-center space-y-4">
        <span className="font-label-mono text-accent-blue">TRANSMISSION RECEIVED</span>
        <h3 className="font-headline-lg-mobile text-text-primary">Connection Specification Logged</h3>
        <p className="font-body-md text-text-secondary">
          We will review your institutional details and respond within 24 operational hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto border border-border-low-contrast bg-surface p-8 relative">
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
      
      <div className="space-y-2 relative z-10">
        <label className="block font-label-mono text-text-secondary uppercase">Name</label>
        <input 
          type="text" 
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full bg-background border border-border-low-contrast px-4 py-3 text-text-primary focus:outline-none focus:border-accent-blue font-body-md"
          placeholder="e.g. Bartolomeu Hangalo"
        />
      </div>

      <div className="space-y-2 relative z-10">
        <label className="block font-label-mono text-text-secondary uppercase">Email</label>
        <input 
          type="email" 
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full bg-background border border-border-low-contrast px-4 py-3 text-text-primary focus:outline-none focus:border-accent-blue font-body-md"
          placeholder="e.g. client@institution.com"
        />
      </div>

      <div className="space-y-2 relative z-10">
        <label className="block font-label-mono text-text-secondary uppercase">Organization</label>
        <input 
          type="text"
          value={form.organization}
          onChange={(e) => setForm({ ...form, organization: e.target.value })}
          className="w-full bg-background border border-border-low-contrast px-4 py-3 text-text-primary focus:outline-none focus:border-accent-blue font-body-md"
          placeholder="e.g. System Infrastructure Inc."
        />
      </div>

      <div className="space-y-2 relative z-10">
        <label className="block font-label-mono text-text-secondary uppercase">Message</label>
        <textarea 
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full bg-background border border-border-low-contrast px-4 py-3 text-text-primary focus:outline-none focus:border-accent-blue font-body-md resize-none"
          placeholder="Describe the institutional workflow or digital infrastructure requirements..."
        />
      </div>

      <div className="relative z-10 pt-4">
        <Button type="submit" variant="primary" className="w-full">
          Transmit Specification
        </Button>
      </div>
    </form>
  );
}
