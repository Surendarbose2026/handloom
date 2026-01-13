import "./Login.css";

export default function Login() {
  function login() {
    localStorage.setItem("loggedIn", "true");
    window.location.reload();
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Handloom Society ERP</h2>
        <p>Secure Login</p>

        <input placeholder="Username" />
        <input type="password" placeholder="Password" />

        <button onClick={login}>Login</button>
      </div>
    </div>
  );
}
