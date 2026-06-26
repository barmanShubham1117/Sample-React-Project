import { useState } from 'react';
import '../styles/InstagramLogin.css';

const InstagramLogin: React.FC = () => {
    const [formData, setFormData] = useState(
        { 
            username: '',
            password: ''
        }
    );
    
    const submitCredentials = (e: any) => {
        e.preventDefault();
        // Handle login logic here
        console.log('Submitted credentials:', formData);
        try {
            fetch('http://localhost:3000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            }).then(response => {
                if (response.ok) {
                    console.log('Login successful');
                } else {
                    console.error('Login failed');
                }
            }).catch(error => {
                console.error('Error during login request:', error);
            });
        } catch (error) {
            console.error('Login error:', error);
        }
    }


  return (
    <div className="instagram-login-container">
      <div className="login-wrapper">
        {/* Left side - Phone mockup */}
        <div className="phone-mockup-container">
          <div className="phone-mockup">
            <div className="phone-screen">
              <div className="carousel-image carousel-1"></div>
              <div className="carousel-image carousel-2"></div>
              <div className="carousel-image carousel-3"></div>
            </div>
            <div className="phone-notch"></div>
          </div>
        </div>

        {/* Right side - Login form */}
        <div className="login-form-container">
          <div className="login-card">
            {/* Logo */}
            <div className="logo-section">
              <h1 className="instagram-logo">instagram</h1>
            </div>

            {/* Form */}
            <form className="login-form" onSubmit={submitCredentials}>
              <input
                type="text"
                placeholder="Username"
                className="form-input"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              />
              <input
                type="password"
                placeholder="Password"
                className="form-input"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
              <button type="submit" className="login-button">
                Log In
              </button>
            </form>

            {/* Divider */}
            <div className="divider">
              <span>or</span>
            </div>

            {/* Social login */}
            <div className="social-login">
              <button type="button" className="social-button facebook">
                <span>Log in with Facebook</span>
              </button>
            </div>

            {/* Forgot password */}
            <div className="forgot-password">
              <a href="#forgot">Forgot password?</a>
            </div>

            {/* Sign up link */}
            <div className="signup-section">
              <p>
                Don't have an account? <a href="#signup">Sign up</a>
              </p>
            </div>
          </div>

          {/* App download section */}
          <div className="app-download">
            <p>Get the app.</p>
            <div className="download-buttons">
              <button className="app-button">
                <img src="/api/placeholder/136/40" alt="App Store" />
              </button>
              <button className="app-button">
                <img src="/api/placeholder/136/40" alt="Google Play" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstagramLogin;
