import React from "react";
import styles from "./Navbar.module.css";
import { Globe } from "lucide-react"; // Using lucide-react for the icon

export default function Navbar() {
  return (
    <nav className={styles.navContainer}>
      <div className={styles.navBox}>
        {/* Left: Logo */}
        <div className={styles.logo}>
          Blu<span>.</span>
        </div>

        {/* Middle: Links */}
        <ul className={styles.navLinks}>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About the Founder</a></li>
          <li><a href="#services">Why</a></li>
          <li><a href="#contact">Services</a></li>
        </ul>

        {/* Right: Actions */}
        <div className={styles.navActions}>
          <button className={styles.langBtn}>
            <Globe size={20} />
          </button>
          <button className={styles.ctaBtn}>Book a call</button>
        </div>
      </div>
    </nav>
  );
}