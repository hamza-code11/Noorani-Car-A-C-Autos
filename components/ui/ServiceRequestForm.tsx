// src/components/ui/ServiceRequestForm.tsx
"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  UserIcon,
  PhoneIcon,
  EnvelopeIcon,
  CarIcon,
  WrenchIcon,
  ClockIcon,
  CalendarIcon,
  BoxIcon,
  HomeIcon,
  StoreIcon,
} from "@/config/serviceIcons";
import styles from "./ServiceRequestForm.module.css";
import { SERVICES } from "@/config/services";
import { PACKAGES } from "@/config/packages";
import { BRAND } from "@/config/brand";

const DAYS = [
  { value: "Monday", label: "Monday" },
  { value: "Tuesday", label: "Tuesday" },
  { value: "Wednesday", label: "Wednesday" },
  { value: "Thursday", label: "Thursday" },
  { value: "Friday", label: "Friday (Closed)", disabled: true },
  { value: "Saturday", label: "Saturday" },
  { value: "Sunday", label: "Sunday" },
];

const SERVICE_MODES = [
  { value: "home", label: "Home Service", Icon: HomeIcon },
  { value: "shop", label: "Shop Service", Icon: StoreIcon },
];

function formatTime(value: string) {
  if (!value) return "Not specified";
  const [h, m] = value.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(hour12).padStart(2, "0")}:${String(m).padStart(
    2,
    "0"
  )} ${period}`;
}

export default function ServiceRequestForm() {
  const searchParams = useSearchParams();
  const pkgId = searchParams.get("package");
  const serviceSlug = searchParams.get("service");
  const modeParam = searchParams.get("mode");

  const initialPackage = pkgId
    ? PACKAGES.find((p) => p.id === pkgId) || null
    : null;
  const initialService =
    SERVICES.find((s) => s.slug === serviceSlug) || SERVICES[0];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(initialService.title);
  const [otherService, setOtherService] = useState("");
  const [car, setCar] = useState("");
  const [day, setDay] = useState("Monday");
  const [time, setTime] = useState("");
  const [mode, setMode] = useState<"home" | "shop">(
    modeParam === "home" ? "home" : "shop"
  );
  const [selectedPackage, setSelectedPackage] = useState(
    initialPackage ? initialPackage.name : ""
  );
  const [note, setNote] = useState("");

  // Sync package from URL query
  useEffect(() => {
    if (!pkgId) return;
    const found = PACKAGES.find((p) => p.id === pkgId);
    if (found) setSelectedPackage(found.name);
  }, [pkgId]);

  // Sync service from URL query
  useEffect(() => {
    if (!serviceSlug) return;
    const found = SERVICES.find((s) => s.slug === serviceSlug);
    if (found) setService(found.title);
  }, [serviceSlug]);

  // Sync mode from URL query
  useEffect(() => {
    if (modeParam === "home" || modeParam === "shop") {
      setMode(modeParam);
    }
  }, [modeParam]);

  const isOther = service === "Other";
  const isPackage = !!selectedPackage;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const finalService = isOther
      ? otherService.trim() || "Other"
      : service;

    const modeLabel =
      SERVICE_MODES.find((m) => m.value === mode)?.label || mode;

    const lines = [
      `*New Service Request — ${BRAND.name}*`,
      ``,
      `*Name:* ${name.trim()}`,
      `*Phone:* ${phone.trim()}`,
    ];

    if (email.trim()) lines.push(`*Email:* ${email.trim()}`);

    lines.push(`*Service Type:* ${modeLabel}`);

    if (isPackage) {
      lines.push(`*Package:* ${selectedPackage}`);
    } else {
      lines.push(`*Service:* ${finalService}`);
    }

    lines.push(`*Car Model:* ${car.trim() || "Not specified"}`);
    lines.push(`*Preferred Day:* ${day}`);
    lines.push(`*Preferred Time:* ${formatTime(time)}`);

    if (note.trim()) lines.push(`*Note:* ${note.trim()}`);

    lines.push(``, `_Sent from website booking form_`);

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
        <h3 className={styles.formTitle}>Service Request</h3>
        <p className={styles.formHint}>
          Your details will be sent securely to our WhatsApp.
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

            {/* Service Type Tabs + Package Dropdown (same row with labels) */}
      <div className={styles.modeRow}>
        <div className={styles.modeCol}>
          <span className={styles.modeLabel}>Service Type</span>
          <div
            className={styles.modeTabs}
            role="tablist"
            aria-label="Service Type"
          >
            {SERVICE_MODES.map(({ value, label, Icon }) => (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={mode === value}
                className={`${styles.modeTab} ${
                  mode === value ? styles.modeTabActive : ""
                }`}
                onClick={() => setMode(value as "home" | "shop")}
              >
                <Icon size={14} />
                {label}
              </button>
            ))}
          </div>
        </div>

        <label className={styles.packageSelect}>
          <span className={styles.modeLabel}>Select Package</span>
          <div className={styles.inputWrap}>
            <BoxIcon size={14} className={styles.inputIcon} />
            <select
              className={styles.input}
              value={selectedPackage}
              onChange={(e) => setSelectedPackage(e.target.value)}
            >
              <option value="">None</option>
              {PACKAGES.map((pkg) => (
                <option key={pkg.id} value={pkg.name}>
                  {pkg.name} — {pkg.price}
                </option>
              ))}
            </select>
          </div>
        </label>
      </div>


      {/* Service + Car Model (only when no package selected) */}
      {!isPackage && (
        <div className={styles.fieldGroup}>
          <label className={styles.label}>
            Service
            <div className={styles.inputWrap}>
              <WrenchIcon size={14} className={styles.inputIcon} />
              <select
                className={styles.input}
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                {SERVICES.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="Other">Other</option>
              </select>
            </div>
          </label>

          <label className={styles.label}>
            Car Model
            <div className={styles.inputWrap}>
              <CarIcon size={14} className={styles.inputIcon} />
              <input
                type="text"
                className={styles.input}
                placeholder="e.g. Corolla 2018"
                value={car}
                onChange={(e) => setCar(e.target.value)}
              />
            </div>
          </label>
        </div>
      )}

      {/* Car Model only (when package selected) */}
      {isPackage && (
        <label className={styles.label}>
          Car Model
          <div className={styles.inputWrap}>
            <CarIcon size={14} className={styles.inputIcon} />
            <input
              type="text"
              className={styles.input}
              placeholder="e.g. Corolla 2018"
              value={car}
              onChange={(e) => setCar(e.target.value)}
            />
          </div>
        </label>
      )}

      {/* Extra input if "Other" selected */}
      {!isPackage && isOther && (
        <label className={styles.label}>
          Describe your service
          <input
            type="text"
            className={`${styles.input} ${styles.inputNoIcon}`}
            placeholder="e.g. Headlight restoration"
            value={otherService}
            onChange={(e) => setOtherService(e.target.value)}
            required
          />
        </label>
      )}

      {/* Day + Time */}
      <div className={styles.fieldGroup}>
        <label className={styles.label}>
          Preferred Day
          <div className={styles.inputWrap}>
            <CalendarIcon size={14} className={styles.inputIcon} />
            <select
              className={styles.input}
              value={day}
              onChange={(e) => setDay(e.target.value)}
            >
              {DAYS.map((d) => (
                <option
                  key={d.value}
                  value={d.value}
                  disabled={d.disabled}
                >
                  {d.label}
                </option>
              ))}
            </select>
          </div>
        </label>

        <label className={styles.label}>
          Preferred Time
          <div className={styles.inputWrap}>
            <ClockIcon size={14} className={styles.inputIcon} />
            <input
              type="time"
              className={styles.input}
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </div>
        </label>
      </div>

      {/* Additional note */}
      <label className={styles.label}>
        Additional Note (optional)
        <textarea
          className={`${styles.input} ${styles.inputNoIcon} ${styles.textarea}`}
          placeholder="Tell us about the issue, preferred time, or any other details..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={4}
        />
      </label>

      <button type="submit" className={styles.submitBtn}>
        Send Request
      </button>

      <p className={styles.formFootnote}>
        You&apos;ll be redirected to WhatsApp — just press send.
      </p>
    </form>
  );
}
