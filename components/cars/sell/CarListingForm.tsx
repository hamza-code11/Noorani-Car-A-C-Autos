// src/components/cars/sell/CarListingForm.tsx
"use client";

import { useState, type FormEvent } from "react";
import {
  UserIcon,
  PhoneIcon,
  CarIcon,
  WrenchIcon,
  WhatsappIcon,
} from "@/config/serviceIcons";
import { BRAND } from "@/config/brand";
import styles from "./CarListingForm.module.css";

const FUEL_OPTIONS = ["Petrol", "Diesel", "Hybrid", "CNG", "Electric"];
const TRANSMISSION_OPTIONS = ["Manual", "Automatic"];
const CONDITION_OPTIONS = ["Used", "New"];

export default function CarListingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [year, setYear] = useState("");
  const [mileage, setMileage] = useState("");
  const [fuel, setFuel] = useState("Petrol");
  const [transmission, setTransmission] = useState("Automatic");
  const [engine, setEngine] = useState("");
  const [color, setColor] = useState("");
  const [registered, setRegistered] = useState("");
  const [owners, setOwners] = useState("");
  const [condition, setCondition] = useState("Used");
  const [description, setDescription] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const lines = [
      `*Sell Your Car Request — ${BRAND.name}*`,
      ``,
      `*Seller Name:* ${name.trim()}`,
      `*Seller Phone:* ${phone.trim()}`,
      ``,
      `*Car:* ${title.trim()}`,
      `*Price:* ${price.trim()}`,
      `*Year:* ${year.trim()}`,
      `*Mileage:* ${mileage.trim()}`,
      `*Fuel:* ${fuel}`,
      `*Transmission:* ${transmission}`,
      `*Engine:* ${engine.trim()}`,
      `*Color:* ${color.trim()}`,
      `*Registered:* ${registered.trim()}`,
      `*Owners:* ${owners.trim()}`,
      `*Condition:* ${condition}`,
      ``,
      `*Description:*`,
      description.trim() || "—",
      ``,
      `_Sent from website sell car form_`,
    ];

    window.open(
      `${BRAND.social.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>

      {/* HORIZONTAL GRID — 3 columns desktop */}
      <div className={styles.grid3}>
        <label className={styles.label}>
          Your Name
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

        <label className={styles.label}>
          Car Title
          <div className={styles.inputWrap}>
            <CarIcon size={14} className={styles.inputIcon} />
            <input
              type="text"
              className={styles.input}
              placeholder="e.g. Toyota Corolla 2018"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
        </label>
      </div>

      {/* PRICE + YEAR + MILEAGE */}
      <div className={styles.grid3}>
        <label className={styles.label}>
          Price
          <input
            type="text"
            className={`${styles.input} ${styles.inputNoIcon}`}
            placeholder="e.g. Rs. 42,50,000"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </label>

        <label className={styles.label}>
          Year
          <input
            type="text"
            className={`${styles.input} ${styles.inputNoIcon}`}
            placeholder="e.g. 2018"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            required
          />
        </label>

        <label className={styles.label}>
          Mileage
          <input
            type="text"
            className={`${styles.input} ${styles.inputNoIcon}`}
            placeholder="e.g. 68,000 km"
            value={mileage}
            onChange={(e) => setMileage(e.target.value)}
            required
          />
        </label>
      </div>

      {/* FUEL + TRANSMISSION + ENGINE */}
      <div className={styles.grid3}>
        <label className={styles.label}>
          Fuel
          <select
            className={`${styles.input} ${styles.inputNoIcon}`}
            value={fuel}
            onChange={(e) => setFuel(e.target.value)}
          >
            {FUEL_OPTIONS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.label}>
          Transmission
          <select
            className={`${styles.input} ${styles.inputNoIcon}`}
            value={transmission}
            onChange={(e) => setTransmission(e.target.value)}
          >
            {TRANSMISSION_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.label}>
          Engine
          <div className={styles.inputWrap}>
            <WrenchIcon size={14} className={styles.inputIcon} />
            <input
              type="text"
              className={styles.input}
              placeholder="e.g. 1.3L VVT-i"
              value={engine}
              onChange={(e) => setEngine(e.target.value)}
              required
            />
          </div>
        </label>
      </div>

      {/* COLOR + REGISTERED + OWNERS */}
      <div className={styles.grid3}>
        <label className={styles.label}>
          Color
          <input
            type="text"
            className={`${styles.input} ${styles.inputNoIcon}`}
            placeholder="e.g. Pearl White"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            required
          />
        </label>

        <label className={styles.label}>
          Registered
          <input
            type="text"
            className={`${styles.input} ${styles.inputNoIcon}`}
            placeholder="e.g. Karachi"
            value={registered}
            onChange={(e) => setRegistered(e.target.value)}
            required
          />
        </label>

        <label className={styles.label}>
          Owners
          <input
            type="text"
            className={`${styles.input} ${styles.inputNoIcon}`}
            placeholder="e.g. 1st Owner"
            value={owners}
            onChange={(e) => setOwners(e.target.value)}
            required
          />
        </label>
      </div>

      {/* CONDITION */}
      <div className={styles.grid3}>
        <label className={styles.label}>
          Condition
          <select
            className={`${styles.input} ${styles.inputNoIcon}`}
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
          >
            {CONDITION_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* DESCRIPTION — full width */}
      <label className={styles.label}>
        Description
        <textarea
          className={`${styles.input} ${styles.inputNoIcon} ${styles.textarea}`}
          placeholder="Tell us about the car — service history, condition, features, etc."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={5}
          required
        />
      </label>

      <button type="submit" className={styles.submitBtn}>
        <WhatsappIcon size={16} />
        Send Request on WhatsApp
      </button>
    </form>
  );
}
