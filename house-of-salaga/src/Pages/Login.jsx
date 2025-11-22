import React from "react";
import { Link, useNavigate } from "react-router-dom"; // <-- useNavigate import karanawa
import styles from '../components/Login.module.css'; // CSS Module

const Login = () => {
  const navigate = useNavigate(); // <-- navigate function ekak create karanawa

  const handleSubmit = (e) => {
    e.preventDefault();

    // Sign in click karama user profile page ekata redirect karanawa
    navigate("/profile"); // <-- /profile kiyanne user profile page route eka
  };

  return (
    <div className={styles['register-wrapper']}>

      {/* LEFT SIDE */}
      <div className={styles['register-left']}>
        <div className={styles['register-left-overlay']}></div>

        <div className={styles['register-left-content']}>
          <div className={styles['register-logo-circle']}>HS</div>

          <h2 className={styles['left-title']}>Welcome Back!</h2>

          <p className={styles['left-subtitle']}>
            Sign in to explore our exclusive collection of kurtas, traditional wear,
            and modern fashion for the entire family.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className={styles['register-right']}>
        <div className={styles['register-box']}>

          {/* TITLES */}
          <h1 className={styles['reg-title']}>Sign In</h1>
          <p className={styles['reg-subtitle']}>Welcome back to House of Salaga</p>

          {/* SOCIAL BUTTONS */}
          <div className={styles['social-section']}>
            <button className={styles['social-btn']}>
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg"
                alt="Google"
              />
              Continue with Google
            </button>

            <button className={styles['social-btn']}>
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg"
                alt="Facebook"
              />
              Continue with Facebook
            </button>

            <button className={styles['social-btn']}>
              <img
                src="https://cdn-icons-png.flaticon.com/512/561/561127.png"
                alt="Email"
              />
              Continue with Email
            </button>
          </div>

          {/* DIVIDER */}
          <div className={styles['divider-row']}>
            <div className={styles['line']}></div>
            <span>Or sign in with password</span>
            <div className={styles['line']}></div>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className={styles['form-area']}>
            <label>Email Address</label>
            <input type="email" placeholder="your.email@example.com" required className={styles['form-input']} />

            <label>Password</label>
            <input type="password" placeholder="Enter your password" required className={styles['form-input']} />

            <div className={styles['remember-me']}>
              <input type="checkbox" />
              <span>Remember me</span>

              <a href="#" className={styles['forgot']}>Forgot Password ?</a>
            </div>

            <button className={styles['submit-btn']} type="submit">
              Sign In
            </button>
          </form>

          {/* FOOTER */}
          <p className={styles['bottom-login']}>
            Don't have an account?{" "}
            <Link to="/register" className={styles['link']}>Sign up</Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;
