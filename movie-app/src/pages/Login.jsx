export default function Login() {
    return (
      <div className="login-page">
        <div className="login-box">
          <h1 className="login-logo">🎬</h1>
          <h2>Login</h2>
  
          <input type="email" placeholder="Email address" />
          <input type="password" placeholder="Password" />
  
          <button>Login to your account</button>
  
          <p>
            Don’t have an account? <span>Sign Up</span>
          </p>
        </div>
      </div>
    )
  }
  