// src/components/ui/ContactForm.tsx
"use client";

import { useState, type FormEvent } from "react";
import {
  UserIcon,
  PhoneIcon,
  EnvelopeIcon,
} from "@/config/serviceIcons";
import styles from "./ContactForm.module.css";
import { BRAND } from "@/config/brand";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const lines = [
      `*New Contact Message — ${BRAND.name}*`,
      ``,
      `*Name:* ${name.trim()}`,
      `*Phone:* ${phone.trim()}`,
      `*Email:* ${email.trim() || "Not provided"}`,
      ``,
      `*Message:*`,
      message.trim(),
      ``,
      `_Sent from website contact form_`,
    ];

    window.open(
      `${BRAND.social.whatsapp}?text=${encodeURIComponent(
        lines.join("\n")
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formHead}>
        <h3 className={styles.formTitle}>Send a Message</h3>
        <p className={styles.formHint}>
          Fill the form — your message will go directly to our WhatsApp.
        </p>
      </div>

      {/* Name + Phone */}
      <div className={styles.fieldGroup}>
        <label className={styles.label}>
          Full Name
          <div className={styles.inputWrap}>
            <UserIcon size={14} className={styles.inputIcon} />
            <input
              type="text"
              className={styles.input}
              placeholder="e.g. Ali Khan"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        </label>

        <label className={styles.label}>
          Phone Number
          <div className={styles.inputWrap}>
            <PhoneIcon size={14} className={styles.inputIcon} />
            <input
              type="tel"
              className={styles.input}
              placeholder="e.g. 0300 1234567"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
        </label>
      </div>

      {/* Email */}
      <label className={styles.label}>
        Email (optional)
        <div className={styles.inputWrap}>
          <EnvelopeIcon size={14} className={styles.inputIcon} />
          <input
            type="email"
            className={styles.input}
            placeholder="e.g. ali@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </label>

      {/* Message */}
      <label className={styles.label}>
        Message
        <textarea
          className={`${styles.input} ${styles.inputNoIcon} ${styles.textarea}`}
          placeholder="Tell us what you need help with..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          required
        />
      </label>

      <button type="submit" className={styles.submitBtn}>
        Send Now
      </button>

      <p className={styles.formFootnote}>
        You&apos;ll be redirected to WhatsApp — just press send.
      </p>
    </form>
  );
}
