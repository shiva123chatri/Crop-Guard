"use client";

import React from "react";
import Link from "next/link";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Hero section */}
      <section className={styles.hero}>
        <h1>Welcome to CropNurture</h1>
        <p>
          AI-powered crop disease detection, outbreak alerts, and
          pharmacy assistance — all in one place.
        </p>
        <Link href="/analyze" className={styles.heroBtn}>
          Analyze Your Crop
        </Link>
      </section>

      {/* Features section */}
      <section className={styles.features}>
        <h2>What CropNurture Offers</h2>
        <div className={styles.featureGrid}>
          <div className={styles.featureItem}>
            <h3>Crop Analysis</h3>
            <p>Upload a photo and detect crop diseases instantly.</p>
            <Link href="/analyze">Try it now</Link>
          </div>

          <div className={styles.featureItem}>
            <h3>Outbreak Alerts</h3>
            <p>See recent disease outbreaks across regions.</p>
            <Link href="/alerts">View alerts</Link>
          </div>

          <div className={styles.featureItem}>
            <h3>Pharmacist Locator</h3>
            <p>Find pharmacies near you for treatment supplies.</p>
            <Link href="/pharmacists">Find pharmacies</Link>
          </div>

          <div className={styles.featureItem}>
            <h3>Education</h3>
            <p>Learn about crop care and disease prevention.</p>
            <Link href="/education">Start learning</Link>
          </div>
        </div>
      </section>

      {/* Newsletter section */}
      <section className={styles.newsletter}>
        <h2>Stay Updated</h2>
        <p>Get the latest outbreak alerts and crop care tips.</p>
        <form
          className={styles.newsletterForm}
          onSubmit={(e) => e.preventDefault()}
        >
          <input type="email" placeholder="Enter your email" required />
          <button type="submit" className={styles.heroBtn}>
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
}