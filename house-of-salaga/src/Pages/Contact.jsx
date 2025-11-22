import React from "react";
import styles from '../components/Contact.module.css'; 
import { HiPhone, HiMail, HiLocationMarker } from "react-icons/hi";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <>
  <div className={styles.pageWrapper}>

    {/* Title Section */}
    <div className={styles.titleSection}>
      <h1>Contact Us</h1>
      <p>We'd love to hear from you</p>
    </div>

    {/* Hero Banner */}
    <div className={styles.heroSection}>
      <div className={styles.overlay}></div>
      <div className={styles.heroContent}>
        <h2>Get in Touch</h2>
        <p>
          Visit our store or reach out to us. We're here to help you find the
          perfect outfit for every occasion.
        </p>
      </div>
    </div>

    {/* Two Column Section */}
    <div className={styles.twoColumn}>
      {/* Store Info */}
      <div className={styles.leftBox}>
        <h2 className={styles.title}>Get in Touch</h2>
        <p className={styles.subtitle}>
          Have questions? We’re here to help. Reach out anytime!
        </p>

        <div className={styles.infoBox}>
          <HiPhone className={styles.icon} />
          <div>
            <h4>Phone</h4>
            <p>+91 98765 43210</p>
          </div>
        </div>

        <div className={styles.infoBox}>
          <HiMail className={styles.icon} />
          <div>
            <h4>Email</h4>
            <p>contact@houseofsalaga.com</p>
          </div>
        </div>

        <div className={styles.infoBox}>
          <HiLocationMarker className={styles.icon} />
          <div>
            <h4>Address</h4>
            <p>123 Fashion Street, Downtown, City 560001</p>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className={styles.rightBox}>
        <h2 className={styles.formTitle}>Send us a Message</h2>

        <form className={styles.form}>
          <input type="text" placeholder="Your Name" className={styles.input} />
          <input type="email" placeholder="Your Email" className={styles.input} />
          <textarea placeholder="Your Message" className={styles.textarea}></textarea>

          <button type="submit" className={styles.button}>Submit</button>
        </form>
      </div>
    </div>

    {/* Hours + Quote */}
    <div className={styles.cardGrid}>
      <div className={styles.hoursCard}>
        <h2 className={styles.cardTitle}>Opening Hours</h2>

        <div className={styles.row}><span>Monday – Friday:</span><span>10:00 AM – 8:00 PM</span></div>
        <div className={styles.row}><span>Saturday:</span><span>10:00 AM – 8:00 PM</span></div>
        <div className={styles.row}><span>Sunday:</span><span>11:00 AM – 7:00 PM</span></div>
        <div className={styles.row}><span>Public Holidays:</span><span>Closed</span></div>
      </div>

      <div className={styles.quoteCard}>
        <p className={styles.quoteText}>
          "Fashion is the armor to survive the reality of everyday life."
        </p>
        <p className={styles.quoteAuthor}>— Bill Cunningham</p>
      </div>
    </div>

    {/* What We Offer */}
    <div className={styles.offerCard}>
      <h2 className={styles.cardTitle}>What We Offer</h2>
      <ul>
        <li>Exclusive collection of women's kurtas & ethnic wear</li>
        <li>Premium men's traditional and casual clothing</li>
        <li>Adorable kids' dresses for all occasions</li>
        <li>Custom tailoring and alterations available</li>
        <li>Personal styling consultation by appointment</li>
      </ul>
    </div>

  </div>

  <Footer />
</>
  );
};

export default Contact;
