import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signupUser } from "../api/api";
import "../styles/auth.css";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    first: "",
    last: "",
    user: "",
    pass: "",
    confirm: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.first || !form.last || !form.user || !form.pass || !form.confirm)
      return setError("Please fill all fields");

    if (form.pass !== form.confirm)
      return setError("Passwords do not match");

    try {
      const res = await signupUser({
        firstName: form.first,
        lastName: form.last,
        email: form.user,
        password: form.pass,
      });

      // show success message
      setSuccess(res.msg);

      // go to login after 1.5 sec
      setTimeout(() => navigate("/login"), 1500);

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSignup}>
        <h2>Create Account 🚀</h2>

        {error && <p className="auth-error">{error}</p>}
        {success && <p style={{color:"green"}}>{success}</p>}

        <div className="name-row">
          <input className="auth-input" name="first" placeholder="First Name" onChange={handleChange}/>
          <input className="auth-input" name="last" placeholder="Last Name" onChange={handleChange}/>
        </div>

        <input className="auth-input" name="user" placeholder="Email" onChange={handleChange}/>
        <input className="auth-input" type="password" name="pass" placeholder="Password" onChange={handleChange}/>
        <input className="auth-input" type="password" name="confirm" placeholder="Confirm Password" onChange={handleChange}/>

        <button className="auth-btn">Create Account</button>

        <div className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </form>
    </div>
  );
}

export default Signup;
