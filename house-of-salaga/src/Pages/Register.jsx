import React from "react";
import { Link } from "react-router-dom";
import styles from "../components/Register.module.css";

const Register = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className={styles["register-wrapper"]}>
      {/* LEFT SIDE */}
      <div className={styles["register-left"]}>
        <div className={styles["register-left-overlay"]}></div>

        <div className={styles["register-left-content"]}>
          <div className={styles["register-logo-circle"]}>HS</div>

          <h2 className={styles["left-title"]}>Join Our Family!</h2>

          <p className={styles["left-subtitle"]}>
            Create an account to enjoy exclusive offers, personalized
            recommendations, and seamless shopping experience.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className={styles["register-right"]}>
        <div className={styles["register-box"]}>
          <h1 className={styles["reg-title"]}>Create Account</h1>
          <p className={styles["reg-subtitle"]}>Join House of Salaga Today</p>

          {/* SOCIAL BUTTONS */}
          <div className={styles["social-section"]}>
            <button className={styles["social-btn"]}>
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg"
                alt="Google"
              />
              Sign up with Google
            </button>

            <button className={styles["social-btn"]}>
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg"
                alt="Facebook"
              />
              Sign up with Facebook
            </button>

            <button className={styles["social-btn"]}>
              <img
                src="https://cdn-icons-png.flaticon.com/512/561/561127.png"
                alt="Email"
              />
              Sign up with Email
            </button>
          </div>

          {/* DIVIDER */}
          <div className={styles["divider-row"]}>
            <div className={styles.line}></div>
            <span>Or register with email</span>
            <div className={styles.line}></div>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className={styles["form-area"]}>
            <label>Full Name</label>
            <input type="text" placeholder="Enter your full name" required />

            <label>Email Address</label>
            <input type="email" placeholder="your.email@example.com" required />

            <label>Phone Number</label>
            <input type="text" placeholder="+94 98765 43210" required />

            <label>Password</label>
            <input type="password" placeholder="Create a strong password" required />

            <label>Confirm Password</label>
            <input type="password" placeholder="Re-enter your password" required />

            <div className={styles["terms-row"]}>
              <input type="checkbox" required />
              <p>
                I agree to the{" "}
                <span className={styles.link}>Terms & Conditions</span> and{" "}
                <span className={styles.link}>Privacy Policy</span>.
              </p>
            </div>

            <button type="submit" className={styles["submit-btn"]}>
              Create Account
            </button>
          </form>

          {/* FOOTER */}
          <p className={styles["bottom-login"]}>
            Already have an account?{" "}
            <Link to="/login" className={styles.link}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
